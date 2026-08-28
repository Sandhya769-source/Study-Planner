import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaBook,
  FaPlus,
  FaTrash,
  FaCheckCircle,
  FaRegCircle,
  FaCalendarAlt,
  FaClock,
  FaGraduationCap,
  FaFire,
  FaChartBar,
  FaRegClock,
  FaTasks,
  FaTimes,
  FaEdit,
} from 'react-icons/fa';

const SUBJECTS = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'English',
  'History',
  'Geography',
  'Computer Science',
  'Economics',
  'Other',
];

const SUBJECT_COLORS = {
  Mathematics: '#6C63FF',
  Physics: '#FF6584',
  Chemistry: '#FFB84C',
  Biology: '#2BD9AF',
  English: '#4DA8FF',
  History: '#C084FC',
  Geography: '#34D399',
  'Computer Science': '#FF6B6B',
  Economics: '#FBBF24',
  Other: '#94A3B8',
};

const SUBJECT_ICONS = {
  Mathematics: FaBook,
  Physics: FaRegClock,
  Chemistry: FaTasks,
  Biology: FaGraduationCap,
  History: FaCalendarAlt,
  'Computer Science': FaTasks,
};

function StudyPlanner() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState({ title: '', subject: 'Mathematics', duration: 60, date: '' });
  const [filter, setFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);

  const allSubjects = [...new Set(tasks.map((t) => t.subject))];

  const addTask = () => {
    if (!input.title.trim()) return;
    if (editing) {
      setTasks(tasks.map((t) => (t.id === editing ? { ...input, id: t.id, completed: t.completed, createdAt: t.createdAt } : t)));
      setEditing(null);
    } else {
      const newTask = {
        id: Date.now(),
        ...input,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      setTasks([newTask, ...tasks]);
    }
    setInput({ title: '', subject: 'Mathematics', duration: 60, date: '' });
    setShowModal(false);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const startEdit = (task) => {
    setEditing(task.id);
    setInput({ title: task.title, subject: task.subject, duration: task.duration, date: task.date });
    setShowModal(true);
  };

  const filteredTasks = filter === 'All' ? tasks : tasks.filter((t) => t.subject === filter);

  const completed = tasks.filter((t) => t.completed).length;
  const totalDuration = tasks.filter((t) => !t.completed).reduce((sum, t) => sum + Number(t.duration || 0), 0);
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  const cleanTasks = tasks.filter((t) => !t.completed);

  return (
    <div className="app">
      <AnimatedBackground />
      <header className="header">
        <div className="logo">
          <FaGraduationCap size={32} />
          <span>StudyPlanner</span>
        </div>
        <div className="date">{today}</div>
      </header>

      <div className="dashboard">
        <aside className="sidebar">
          <NavCard
            icon={<FaFire />}
            title="Streak"
            value={12}
            color="#FF6584"
            label="days"
          />
          <NavCard
            icon={<FaTasks />}
            title="Pending"
            value={cleanTasks.length}
            color="#FFB84C"
            label="tasks"
          />
          <NavCard
            icon={<FaChartBar />}
            title="Completed"
            value={completed}
            color="#2BD9AF"
            label="done"
          />
        </aside>

        <main className="main">
          <div className="hero">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Organize Your <span className="gradient-text">Study Sessions</span>
            </motion.h1>
            <p>
              Plan, track, and conquer your academic goals with a beautiful
              3D-powered study planner.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="add-btn"
              onClick={() => {
                setEditing(null);
                setShowModal(true);
              }}
            >
              <FaPlus /> Add New Task
            </motion.button>
          </div>

          <ProgressBar completed={completed} total={tasks.length} totalMinutes={totalDuration} />

          <div className="filters">
            <FilterChip label="All" active={filter === 'All'} onClick={() => setFilter('All')} />
            {allSubjects.map((s) => (
              <FilterChip
                key={s}
                label={s}
                color={SUBJECT_COLORS[s] || SUBJECT_COLORS.Other}
                active={filter === s}
                onClick={() => setFilter(s)}
              />
            ))}
          </div>

          <TaskList
            tasks={filteredTasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onEdit={startEdit}
          />

          {tasks.length === 0 && (
            <EmptyState onAdd={() => setShowModal(true)} />
          )}
        </main>
      </div>

      <AnimatePresence>
        {showModal && (
          <Modal
            editing={editing}
            input={input}
            setInput={setInput}
            onClose={() => {
              setShowModal(false);
              setEditing(null);
            }}
            onSave={addTask}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function AnimatedBackground() {
  const floaters = [
    { left: '5%', top: '15%', size: 70, delay: 0 },
    { left: '10%', top: '70%', size: 50, delay: 1.2 },
    { left: '18%', top: '40%', size: 35, delay: 2.4 },
    { left: '85%', top: '20%', size: 80, delay: 0.6 },
    { left: '90%', top: '65%', size: 45, delay: 1.8 },
    { left: '75%', top: '85%', size: 60, delay: 3.0 },
    { left: '2%', top: '90%', size: 40, delay: 2.0 },
    { left: '60%', top: '5%', size: 30, delay: 0.9 },
  ];
  return (
    <div className="bg-anim">
      <div className="grid-overlay" />
      {floaters.map((f, i) => (
        <motion.div
          key={i}
          className="floating-shape"
          style={{ left: f.left, top: f.top, width: f.size, height: f.size }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 15, -15, 0],
            opacity: [0.4, 0.8, 0.4],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            delay: f.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

function NavCard({ icon, title, value, label, color }) {
  return (
    <motion.div
      className="nav-card"
      whileHover={{ y: -5, scale: 1.03 }}
      style={{ '--accent': color }}
    >
      <div className="nav-card-icon">{icon}</div>
      <div className="nav-card-value">{value}</div>
      <div className="nav-card-label">{label}</div>
      <div className="nav-card-title">{title}</div>
    </motion.div>
  );
}

function ProgressBar({ completed, total, totalMinutes }) {
  const pct = total === 0 ? 0 : (completed / total) * 100;
  return (
    <motion.div
      className="progress-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <div className="progress-head">
        <span>Daily Progress</span>
        <span className="progress-pct">{Math.round(pct)}%</span>
      </div>
      <div className="progress-track">
        <motion.div
          className="progress-fill"
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
      <div className="progress-meta">
        <span>
          <FaCalendarAlt /> {completed}/{total} tasks
        </span>
        <span>
          <FaClock /> {totalMinutes} min remaining
        </span>
      </div>
    </motion.div>
  );
}

function FilterChip({ label, color, active, onClick }) {
  return (
    <motion.button
      className={`filter-chip ${active ? 'active' : ''}`}
      style={color ? { '--chip-color': color } : undefined}
      onClick={onClick}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
    >
      {label}
    </motion.button>
  );
}

function TaskList({ tasks, onToggle, onDelete, onEdit }) {
  return (
    <div className="task-list">
      <AnimatePresence>
        {tasks.map((task) => {
          const Icon = SUBJECT_ICONS[task.subject] || FaBook;
          const color = SUBJECT_COLORS[task.subject] || SUBJECT_COLORS.Other;
          return (
            <motion.div
              key={task.id}
              className={`task-item ${task.completed ? 'done' : ''}`}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            >
              <div className="task-check" onClick={() => onToggle(task.id)}>
                {task.completed ? (
                  <FaCheckCircle size={24} color="#2BD9AF" />
                ) : (
                  <FaRegCircle size={24} />
                )}
              </div>
              <div className="task-body">
                <div className="task-title">{task.title}</div>
                <div className="task-meta">
                  <span className="subject-tag" style={{ background: `${color}22`, color }}>
                    <Icon size={12} /> {task.subject}
                  </span>
                  <span>
                    <FaClock size={12} /> {task.duration} min
                  </span>
                  {task.date && (
                    <span>
                      <FaCalendarAlt size={12} /> {task.date}
                    </span>
                  )}
                </div>
              </div>
              <div className="task-actions">
                <motion.button
                  className="icon-btn edit"
                  onClick={() => onEdit(task)}
                  whileHover={{ scale: 1.2, rotate: 15 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FaEdit />
                </motion.button>
                <motion.button
                  className="icon-btn delete"
                  onClick={() => onDelete(task.id)}
                  whileHover={{ scale: 1.2, rotate: -15 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FaTrash />
                </motion.button>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

function EmptyState({ onAdd }) {
  return (
    <motion.div
      className="empty"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <motion.div
        animate={{ y: [0, -15, 0], rotate: [0, 5, -5, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="empty-icon"
      >
        <FaBook size={48} />
      </motion.div>
      <h3>No tasks yet</h3>
      <p>Start building your study plan by adding your first task.</p>
      <motion.button onClick={onAdd} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
        <FaPlus /> Create Task
      </motion.button>
    </motion.div>
  );
}

function Modal({ editing, input, setInput, onClose, onSave }) {
  return (
    <motion.div
      className="modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="modal"
        onClick={(e) => e.stopPropagation()}
        initial={{ scale: 0.7, opacity: 0, rotateY: -30 }}
        animate={{ scale: 1, opacity: 1, rotateY: 0 }}
        exit={{ scale: 0.7, opacity: 0, rotateY: 30 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      >
        <div className="modal-head">
          <h2>{editing ? 'Edit Task' : 'Add New Task'}</h2>
          <button className="modal-close" onClick={onClose}>
            <FaTimes />
          </button>
        </div>

        <label className="field">
          <span>Task Title</span>
          <input
            type="text"
            placeholder="e.g. Finish Calculus homework"
            value={input.title}
            onChange={(e) => setInput({ ...input, title: e.target.value })}
            autoFocus
          />
        </label>

        <label className="field">
          <span>Subject</span>
          <div className="subject-picker">
            {SUBJECTS.map((s) => (
              <button
                key={s}
                className={input.subject === s ? 'picked' : ''}
                style={{ '--pick-color': SUBJECT_COLORS[s] }}
                onClick={() => setInput({ ...input, subject: s })}
              >
                {s}
              </button>
            ))}
          </div>
        </label>

        <div className="row">
          <label className="field">
            <span>Duration (min)</span>
            <input
              type="number"
              min="1"
              value={input.duration}
              onChange={(e) => setInput({ ...input, duration: e.target.value })}
            />
          </label>
          <label className="field">
            <span>Date</span>
            <input
              type="date"
              value={input.date}
              onChange={(e) => setInput({ ...input, date: e.target.value })}
            />
          </label>
        </div>

        <motion.button
          className="save-btn"
          onClick={onSave}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          <FaPlus /> {editing ? 'Save Changes' : 'Add Task'}
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

export default StudyPlanner;
