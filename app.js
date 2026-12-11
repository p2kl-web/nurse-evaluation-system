import 'dotenv/config';
import express from 'express';
import session from 'express-session';
import path from 'path';
import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import { Personnel, Ward, Nurse, Observer, JPos, Staff, STAFF_ROLES } from './mongo.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MONGO_URL = process.env.MONGO_URL || 'mongodb://localhost:27017/patient-care';
const HOST = process.env.HOST || '0.0.0.0';
const PORT = Number(process.env.PORT || 3000);
const YEAR_MS = 31556952000;
const MONTH_MS = 2592000000;

// ---------- passwords ----------
// The browser sends md5(password) (js-md5); the server stores bcrypt(md5).
// Older records stored the md5 itself: they are accepted once and upgraded to bcrypt.
const md5 = text => crypto.createHash('md5').update(text).digest('hex');
const isBcrypt = hash => typeof hash === 'string' && hash.startsWith('$2');
const hashPassword = clientHash => bcrypt.hash(clientHash, 10);

async function checkPassword(doc, clientHash) {
  if (!doc || !doc.password || !clientHash) return false;
  if (isBcrypt(doc.password)) return bcrypt.compare(clientHash, doc.password);
  if (doc.password !== clientHash) return false;
  doc.password = await hashPassword(clientHash); // upgrade legacy md5
  await doc.save();
  return true;
}

const strip = doc => {
  if (!doc) return doc;
  const o = doc.toObject ? doc.toObject() : { ...doc };
  delete o.password;
  return o;
};
const oid = id => (mongoose.isValidObjectId(id) ? new mongoose.Types.ObjectId(id) : null);

mongoose.connect(MONGO_URL)
  .then(async () => {
    console.log('Connected to MongoDB successfully!');
    // first run: create the admin account from .env
    if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD && !(await Staff.exists({ role: 'admin' }))) {
      await Staff.create({
        Name: 'Admin',
        email: process.env.ADMIN_EMAIL,
        password: await hashPassword(md5(process.env.ADMIN_PASSWORD)),
        role: 'admin',
      });
      console.log(`Created admin account ${process.env.ADMIN_EMAIL}`);
    }
  })
  .catch(err => console.error('Failed to connect to MongoDB', err));

const app = express();
app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET || 'change-me-in-.env',
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax', maxAge: MONTH_MS },
}));

// ---------- auth middleware ----------
// session.auth = { kind: 'personnel' | 'observer' | 'staff', id, role }
//   personnel = Ward Leader, observer = Branch Head,
//   staff.role = admin | headnurse | executive
const roleOf = req => req.session.auth && req.session.auth.role;
const isApi = req => req.method !== 'GET' || req.path.startsWith('/api') || req.xhr;

function requireRole(...roles) {
  return (req, res, next) => {
    if (req.session.auth && roles.includes(roleOf(req))) return next();
    if (isApi(req)) return res.status(401).json({ error: 'Unauthorized' });
    return res.redirect('/login.html');
  };
}
const VIEWERS = ['admin', 'headnurse', 'executive', 'branchhead'];
const requireLeader = requireRole('wardleader');
const requireAdmin = requireRole('admin');
const requireViewer = requireRole(...VIEWERS);

async function currentLeader(req) {
  return Personnel.findById(req.session.auth.id);
}

// ---------- page access ----------
const LEADER_PAGES = ['/index.html', '/form.html', '/preform.html', '/afteform.html',
  '/seenurse.html', '/seeonenur.html', '/selectform.html'];
app.get('/', (req, res) => {
  const role = roleOf(req);
  if (role === 'wardleader') return res.redirect('/index.html');
  if (role === 'admin') return res.redirect('/admin/index.html');
  if (VIEWERS.includes(role)) return res.redirect('/admin/dashboard.html');
  return res.redirect('/login.html');
});
app.get(LEADER_PAGES, requireLeader);
app.get('/admin/dashboard.html', requireViewer);
app.get(['/admin/index.html', '/admin/Jobpos.html', '/admin/staff.html'], requireAdmin);
app.use(express.static(path.join(__dirname, 'public')));

// ---------- login / logout / register ----------
const HOME = { wardleader: '/index.html', admin: '/admin/index.html' };

app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.json({ ok: false, error: 'Wrong' });

    const staff = await Staff.findOne({ email });
    if (staff && await checkPassword(staff, password)) {
      req.session.auth = { kind: 'staff', id: String(staff._id), role: staff.role };
      return res.json({ ok: true, role: staff.role, redirect: HOME[staff.role] || '/admin/dashboard.html' });
    }

    const observer = await Observer.findOne({ Id: email });
    if (observer && await checkPassword(observer, password)) {
      req.session.auth = { kind: 'observer', id: String(observer._id), role: 'branchhead' };
      return res.json({ ok: true, role: 'branchhead', redirect: '/admin/dashboard.html' });
    }

    const user = await Personnel.findOne({ email });
    if (user && await checkPassword(user, password)) {
      if (!user.ward || user.ward.length === 0) {
        return res.json({ ok: false, error: 'NoWard' });
      }
      req.session.auth = { kind: 'personnel', id: String(user._id), role: 'wardleader' };
      return res.json({ ok: true, role: 'wardleader', redirect: '/index.html' });
    }
    return res.json({ ok: false, error: 'Wrong' });
  } catch (error) {
    console.error('login:', error);
    res.status(500).json({ ok: false, error: 'Internal Server Error' });
  }
});

app.post('/logout', (req, res) => {
  req.session.destroy(() => res.json({ ok: true }));
});

app.get('/api/me', (req, res) => {
  res.json(req.session.auth ? { role: roleOf(req) } : { role: null });
});

app.get('/api/contact', (req, res) => {
  res.json({ email: process.env.ADMIN_CONTACT_EMAIL || '' });
});

app.post('/register', async (req, res) => {
  try {
    const { Name, password, email, ward } = req.body;
    if (!Name || !password || !email) return res.status(400).json({ ok: false, error: 'กรุณากรอกข้อมูลให้ครบ' });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ ok: false, error: 'อีเมลไม่ถูกต้อง' });
    if (await Personnel.exists({ email })) return res.status(409).json({ ok: false, error: 'อีเมลนี้ถูกใช้แล้ว' });
    await Personnel.create({
      Name,
      email,
      password: await hashPassword(password),
      wardName: ward || '',
      ward: [],
    });
    res.json({ ok: true });
  } catch (error) {
    console.error('register:', error);
    res.status(500).json({ ok: false, error: 'Internal Server Error' });
  }
});

// ---------- Ward Leader ----------
async function positionOf(nurse, positions) {
  const now = Date.now();
  for (const p of positions) {
    if ((now - nurse.Date) > p.yearsOfExperience) return p.name;
  }
  return positions.length ? positions[positions.length - 1].name : '';
}

app.post('/getuser', requireLeader, async (req, res) => {
  res.json(strip(await currentLeader(req)));
});

app.post('/getNurses', requireLeader, async (req, res) => {
  try {
    const nurses = await Nurse.find({ personnel: req.session.auth.id });
    const positions = await JPos.find({}).sort({ yearsOfExperience: -1 });
    const out = [];
    for (const n of nurses) {
      out.push({
        Name: n.Name,
        pos: await positionOf(n, positions),
        id: n._id,
        _id: n._id,
        Id: n.Id,
        Date: n.Date,
        personnel: n.personnel,
        testing: n.testing,
      });
    }
    res.json(out);
  } catch (error) {
    console.error('getNurses:', error);
    res.status(500).send('Internal Server Error');
  }
});

app.post('/getAllward', requireLeader, async (req, res) => {
  const user = await currentLeader(req);
  const wards = await Ward.find({ _id: { $in: user.ward } });
  res.json(wards.map(w => ({ Name: w.Name, id: w._id })));
});

app.post('/getTest', requireLeader, async (req, res) => {
  try {
    const ward = await Ward.findById(oid(req.body.ward));
    res.json(ward);
  } catch (error) {
    console.error('getTest:', error);
    res.status(500).send('Internal Server Error');
  }
});

app.post('/saveNurseTest', requireLeader, async (req, res) => {
  try {
    const user = await currentLeader(req);
    const nurse = await Nurse.findById(oid(req.body.nur));
    if (!nurse || String(nurse.personnel) !== String(user._id)) {
      return res.status(403).json({ error: 'This nurse is not under your ward' });
    }
    const ward = await Ward.findById(oid(req.body.ward));
    if (!ward) return res.status(400).json({ error: 'Unknown form' });

    const testing = Array.isArray(req.body.test) ? req.body.test : [];
    let get = 0;
    let sum = 0;
    for (const part of testing) {
      if (!part || typeof part !== 'object' || !Array.isArray(part.exam)) continue;
      for (const ex of part.exam) {
        get += parseInt(ex.score, 10) || 0;
        sum += 2; // each item is scored 0/1/2
      }
    }
    const test = {
      date: Date.now(),
      Id: String(ward._id),
      by: user._id,
      percent: sum ? (get / sum) * 100 : 0,
      pass: ward.pass, // pass threshold comes from the form, not the browser
      get,
      sum,
      test: testing,
      comment: req.body.comment || '',
      development: req.body.development || '',
    };
    await Nurse.findByIdAndUpdate(nurse._id, { $push: { testing: test } });
    res.json({ ok: true, result: { ...test, nurse: nurse.Name, form: ward.Name } });
  } catch (error) {
    console.error('saveNurseTest:', error);
    res.status(500).send('Internal Server Error');
  }
});

// dashboard data for the Ward Leader's own nurses (seeonenur.html)
app.post('/getward_N', requireLeader, async (req, res) => {
  const user = await currentLeader(req);
  res.json({
    wards: await Ward.find({}),
    nurse: await Nurse.find({ personnel: user._id }),
    users: [strip(user)],
    observers: (await Observer.find({ personnel: String(user._id) })).map(strip),
    Jpos: await JPos.find().sort({ yearsOfExperience: 1 }),
  });
});

// ---------- dashboards (Admin / Head Nurse / Executive / Branch Head) ----------
app.post('/admin/getward_N', requireViewer, async (req, res) => {
  const wards = await Ward.find({});
  const Jpos = await JPos.find().sort({ yearsOfExperience: 1 });
  if (roleOf(req) === 'branchhead') {
    // a Branch Head only sees the Ward Leaders (and their nurses) assigned to them
    const me = await Observer.findById(req.session.auth.id);
    const userIds = (me.personnel || []).map(String);
    return res.json({
      wards,
      nurse: await Nurse.find({ personnel: { $in: userIds.map(oid).filter(Boolean) } }),
      users: (await Personnel.find({ _id: { $in: userIds.map(oid).filter(Boolean) } })).map(strip),
      observers: [strip(me)],
      Jpos,
      role: 'branchhead',
    });
  }
  res.json({
    wards,
    nurse: await Nurse.find({}),
    users: (await Personnel.find({})).map(strip),
    observers: (await Observer.find({})).map(strip),
    Jpos,
    role: roleOf(req),
  });
});

// ---------- Admin: organisation tree ----------
const wrap = fn => async (req, res) => {
  try {
    await fn(req, res);
  } catch (error) {
    console.error(req.path, error);
    if (!res.headersSent) res.status(500).send('Internal Server Error');
  }
};

app.post('/admin/createob', requireAdmin, wrap(async (req, res) => {
  const { Name, password, Id } = req.body;
  if (!Name || !password || !Id) return res.status(400).send('Missing data');
  await Observer.create({ Name, Id, password: await hashPassword(password), personnel: [] });
  res.send('Add Succesfuly');
}));

app.post('/admin/fromtouser', requireAdmin, wrap(async (req, res) => {
  const { from, to } = req.body;
  // a Ward Leader belongs to exactly one Branch Head
  await Observer.updateMany({}, { $pull: { personnel: from } });
  await Observer.findByIdAndUpdate(to, { $push: { personnel: from } });
  res.send();
}));

app.post('/admin/createnurse', requireAdmin, wrap(async (req, res) => {
  const { Name, Id, date, to } = req.body;
  const d = new Date(`${date}-01-01T00:00:56`);
  await Nurse.create({ Name, Id, testing: [], Date: d.getTime(), personnel: oid(to) });
  res.send('Add Succesfuly');
}));

app.post('/admin/addwardtouse', requireAdmin, wrap(async (req, res) => {
  const { user, ward } = req.body;
  const war = await Ward.findById(oid(ward));
  if (!war) return res.send('Unfound the ward');
  await Personnel.findByIdAndUpdate(oid(user), { $addToSet: { ward: war._id } });
  res.send('Add Succesfuly');
}));

app.post('/admin/removewardtouse', requireAdmin, wrap(async (req, res) => {
  const { user, ward } = req.body;
  const war = await Ward.findById(oid(ward));
  if (!war) return res.send('Unfound the ward');
  await Personnel.findByIdAndUpdate(oid(user), { $pull: { ward: war._id } });
  res.send('Remove Succesfuly');
}));

app.post('/admin/createward', requireAdmin, wrap(async (req, res) => {
  await Ward.create(req.body.ward);
  res.send('Add Succesfuly');
}));

app.post('/admin/setward', requireAdmin, wrap(async (req, res) => {
  const { ward } = req.body;
  await Ward.findByIdAndUpdate(ward._id, {
    $set: { Name: ward.Name, color: ward.color, fontColor: ward.fontColor, test: ward.test, pass: ward.pass },
  });
  res.send('Add Succesfuly');
}));

app.post('/admin/deleteward', requireAdmin, wrap(async (req, res) => {
  const id = oid(req.body.id);
  await Personnel.updateMany({}, { $pull: { ward: id } });
  await Ward.findByIdAndDelete(id);
  res.send('Deleted');
}));

// edit / delete people in the tree
app.post('/admin/updatenurse', requireAdmin, wrap(async (req, res) => {
  const { id, Name, Id, date } = req.body;
  const set = {};
  if (Name) set.Name = Name;
  if (Id) set.Id = Id;
  if (date) set.Date = new Date(`${date}-01-01T00:00:56`).getTime();
  await Nurse.findByIdAndUpdate(oid(id), { $set: set });
  res.send('Updated');
}));

app.post('/admin/deletenurse', requireAdmin, wrap(async (req, res) => {
  await Nurse.findByIdAndDelete(oid(req.body.id));
  res.send('Deleted');
}));

app.post('/admin/updateuser', requireAdmin, wrap(async (req, res) => {
  const { id, Name, email, password } = req.body;
  const set = {};
  if (Name) set.Name = Name;
  if (email) set.email = email;
  if (password) set.password = await hashPassword(password);
  await Personnel.findByIdAndUpdate(oid(id), { $set: set });
  res.send('Updated');
}));

app.post('/admin/deleteuser', requireAdmin, wrap(async (req, res) => {
  const id = req.body.id;
  if (await Nurse.exists({ personnel: oid(id) })) {
    return res.status(409).send('ยังมีพยาบาลอยู่ภายใต้หัวหน้าวอร์ดคนนี้ กรุณาย้ายหรือลบพยาบาลก่อน');
  }
  await Observer.updateMany({}, { $pull: { personnel: id } });
  await Personnel.findByIdAndDelete(oid(id));
  res.send('Deleted');
}));

app.post('/admin/updateob', requireAdmin, wrap(async (req, res) => {
  const { id, Name, Id, password } = req.body;
  const set = {};
  if (Name) set.Name = Name;
  if (Id) set.Id = Id;
  if (password) set.password = await hashPassword(password);
  await Observer.findByIdAndUpdate(oid(id), { $set: set });
  res.send('Updated');
}));

app.post('/admin/deleteob', requireAdmin, wrap(async (req, res) => {
  const ob = await Observer.findById(oid(req.body.id));
  if (ob && ob.personnel.length) {
    return res.status(409).send('ยังมีหัวหน้าวอร์ดอยู่ภายใต้ Branch-Head คนนี้ กรุณาย้ายก่อน');
  }
  await Observer.findByIdAndDelete(oid(req.body.id));
  res.send('Deleted');
}));

// the admin's own username/password ("Admin username&password" panel)
app.post('/admin/account', requireAdmin, wrap(async (req, res) => {
  const { email, password } = req.body;
  const set = {};
  if (email) {
    const other = await Staff.findOne({ email });
    if (other && String(other._id) !== req.session.auth.id) return res.status(409).send('อีเมลนี้ถูกใช้แล้ว');
    set.email = email;
  }
  if (password) set.password = await hashPassword(password);
  await Staff.findByIdAndUpdate(req.session.auth.id, { $set: set });
  res.send('Updated');
}));

// Head Nurse / Executive / Admin accounts
app.get('/admin/staff', requireAdmin, wrap(async (req, res) => {
  res.json((await Staff.find({})).map(strip));
}));

app.post('/admin/staff', requireAdmin, wrap(async (req, res) => {
  const { Name, email, password, role } = req.body;
  if (!Name || !email || !password || !STAFF_ROLES.includes(role)) return res.status(400).send('Missing data');
  if (await Staff.exists({ email })) return res.status(409).send('อีเมลนี้ถูกใช้แล้ว');
  await Staff.create({ Name, email, role, password: await hashPassword(password) });
  res.send('Added');
}));

app.delete('/admin/staff/:id', requireAdmin, wrap(async (req, res) => {
  const staff = await Staff.findById(oid(req.params.id));
  if (!staff) return res.status(404).send('Not found');
  if (staff.role === 'admin' && (await Staff.countDocuments({ role: 'admin' })) <= 1) {
    return res.status(409).send('ต้องมีผู้ดูแลระบบอย่างน้อย 1 คน');
  }
  await staff.deleteOne();
  res.send('Deleted');
}));

// ---------- Admin: positions by years of experience (Jobpos.html) ----------
app.post('/admin/employees', requireAdmin, async (req, res) => {
  const { name, yearsOfExperience } = req.body;
  try {
    const newEmployee = await JPos.create({ name, yearsOfExperience: yearsOfExperience * YEAR_MS });
    res.json(newEmployee);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/admin/employees', requireAdmin, async (req, res) => {
  try {
    res.json(await JPos.find().sort({ yearsOfExperience: -1 }));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/admin/employees/:id', requireAdmin, async (req, res) => {
  try {
    const { name, yearsOfExperience } = req.body;
    const updatedEmployee = await JPos.findByIdAndUpdate(
      req.params.id,
      { name, yearsOfExperience: yearsOfExperience * YEAR_MS },
      { new: true, runValidators: true },
    );
    res.json(updatedEmployee);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/admin/employees/:id', requireAdmin, async (req, res) => {
  try {
    await JPos.findByIdAndDelete(req.params.id);
    res.json({ message: 'Employee deleted successfully' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST === '0.0.0.0' ? 'localhost' : HOST}:${PORT}/`);
});
