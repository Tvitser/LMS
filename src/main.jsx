import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const icons = {
  grid: 'M3 3h7v7H3V3Zm11 0h7v7h-7V3ZM3 14h7v7H3v-7Zm11 0h7v7h-7v-7Z',
  book: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20V5H6.5A2.5 2.5 0 0 0 4 7.5v12Zm0 0V7.5',
  users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm13 10v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
  calendar: 'M3 9h18M7 3v4m10-4v4M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z',
  message: 'M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z',
  settings: 'M12 15.5A3.5 3.5 0 1 0 12 8a3.5 3.5 0 0 0 0 7.5ZM19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06-1.91 1.91-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V20h-2.7v-.09A1.65 1.65 0 0 0 11.3 18.4a1.65 1.65 0 0 0-1.82.33l-.06.06-1.91-1.91.06-.06A1.65 1.65 0 0 0 7.9 15a1.65 1.65 0 0 0-1.51-1H6.3v-2.7h.09A1.65 1.65 0 0 0 7.9 10.3a1.65 1.65 0 0 0-.33-1.82l-.06-.06L9.42 6.5l.06.06A1.65 1.65 0 0 0 11.3 6.9a1.65 1.65 0 0 0 1-1.51V5.3h2.7v.09A1.65 1.65 0 0 0 16 6.9a1.65 1.65 0 0 0 1.82-.33l.06-.06 1.91 1.91-.06.06A1.65 1.65 0 0 0 19.4 10a1.65 1.65 0 0 0 1.51 1h.09v2.7h-.09A1.65 1.65 0 0 0 19.4 15Z',
  search: 'm21 21-4.35-4.35M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z',
  bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Zm-8 13h4',
  chevron: 'm9 18 6-6-6-6',
  check: 'm5 12 4 4L19 6',
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm0-14v5l3 2',
  plus: 'M12 5v14M5 12h14',
};

function Icon({ name, size = 20, stroke = 1.8 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={icons[name]} />
    </svg>
  );
}

const roleConfig = {
  student: { title: 'Student', name: 'Анна Смирнова', initials: 'АС', nav: ['Обзор', 'Мои курсы', 'Расписание', 'Задания', 'Словарь'] },
  teacher: { title: 'Teacher', name: 'Мария Иванова', initials: 'МИ', nav: ['Обзор', 'Мои классы', 'Расписание', 'Проверка работ', 'Библиотека'] },
  admin: { title: 'Admin', name: 'Алексей Петров', initials: 'АП', nav: ['Обзор', 'Пользователи', 'Курсы', 'Расписание', 'Отчёты'] },
};

function Logo() {
  return (
    <div className="logo" aria-label="Lingua">
      <div className="logo-mark"><span>L</span></div>
      <span>lingua</span>
    </div>
  );
}

function Login({ onLogin }) {
  const [role, setRole] = useState('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');

  async function submit(event) {
    event.preventDefault();
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role, email: email.trim(), password }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || 'Неверный email или пароль для выбранной роли');
        return;
      }
      setError('');
      onLogin(role, remember);
    } catch {
      setError('Сервис авторизации недоступен');
    }
  }

  return (
    <main className="login-page">
      <section className="login-brand" aria-label="Lingua LMS">
        <Logo />
        <div className="brand-copy">
          <span className="eyebrow">ONLINE SCHOOL</span>
          <h1>English for<br />every ambition.</h1>
          <p>Учитесь в удобном темпе, общайтесь с преподавателями и отслеживайте прогресс в одном месте.</p>
        </div>
        <div className="brand-art">
          <div className="orbit orbit-a"><span>✦</span></div>
          <div className="orbit orbit-b"><span>Hi</span></div>
          <div className="language-card card-one">A <b>1</b></div>
          <div className="language-card card-two">Hello<span>Bonjour</span></div>
        </div>
      </section>

      <section className="login-panel">
        <div className="login-box">
          <div className="login-heading">
            <span className="eyebrow">DASHBOARD</span>
            <h2>Добро пожаловать</h2>
            <p>Войдите в свой учебный кабинет</p>
          </div>

          <div className="role-picker" role="radiogroup" aria-label="Выберите роль">
            {Object.entries(roleConfig).map(([key, value]) => (
              <button key={key} type="button" role="radio" aria-checked={role === key} className={role === key ? 'active' : ''} onClick={() => setRole(key)}>
                {value.title}
              </button>
            ))}
          </div>

          <form onSubmit={submit}>
            <label>
              <span>Email</span>
              <input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@school.ru" required />
            </label>
            <label>
              <span>Пароль</span>
              <div className="password-field">
                <input type={showPassword ? 'text' : 'password'} autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Введите пароль" required />
                <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? 'Скрыть пароль' : 'Показать пароль'}>
                  {showPassword ? 'Скрыть' : 'Показать'}
                </button>
              </div>
            </label>
            <div className="form-options">
              <label className="remember"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /> <span>Запомнить меня</span></label>
              <button type="button" className="text-button">Забыли пароль?</button>
            </div>
            {error && <div className="login-error" role="alert">{error}</div>}
            <button className="login-button" type="submit">Войти <Icon name="chevron" size={18} /></button>
          </form>
          <p className="demo-hint">Демо: <b>{role}@lingua.ru</b> / <b>demo1234</b></p>
          <p className="login-footer">Нет аккаунта? <button type="button" className="text-button">Свяжитесь с администрацией</button></p>
        </div>
      </section>
    </main>
  );
}

function Sidebar({ role, active, setActive, onLogout }) {
  const config = roleConfig[role];
  const iconsByNav = [icons.grid, icons.book, icons.calendar, role === 'admin' ? icons.users : icons.message, role === 'student' ? icons.book : icons.settings];
  return (
    <aside className="sidebar">
      <Logo />
      <nav>
        {config.nav.map((item, index) => (
          <button key={item} className={active === item ? 'active' : ''} onClick={() => setActive(item)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={iconsByNav[index]} /></svg>
            <span>{item}</span>
          </button>
        ))}
      </nav>
      <button className="logout" onClick={onLogout}>
        <span className="logout-icon">↗</span>
        <span>Выйти</span>
      </button>
    </aside>
  );
}

function Header({ role, onSearch }) {
  const config = roleConfig[role];
  return (
    <header className="topbar">
      <div className="search-box">
        <Icon name="search" size={18} />
        <input type="search" placeholder="Поиск" onChange={(e) => onSearch(e.target.value)} />
        <kbd>⌘ K</kbd>
      </div>
      <div className="topbar-actions">
        <button className="icon-button" aria-label="Уведомления"><Icon name="bell" size={20} /><span className="notification-dot" /></button>
        <div className="profile">
          <div className="avatar">{config.initials}</div>
          <div>
            <strong>{config.name}</strong>
            <span>{config.title}</span>
          </div>
          <Icon name="chevron" size={16} />
        </div>
      </div>
    </header>
  );
}

function ProgressRing({ value }) {
  const radius = 48;
  const circumference = 2 * Math.PI * radius;
  return (
    <div className="progress-ring">
      <svg viewBox="0 0 112 112">
        <circle cx="56" cy="56" r={radius} fill="none" stroke="#eef0f3" strokeWidth="8" />
        <circle cx="56" cy="56" r={radius} fill="none" stroke="#586d5c" strokeWidth="8" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={circumference * (1 - value / 100)} transform="rotate(-90 56 56)" />
      </svg>
      <div><strong>{value}%</strong><span>прогресс</span></div>
    </div>
  );
}

function StudentDashboard() {
  const courses = [
    { title: 'General English', level: 'B1', lesson: 'Урок 18 · Present Perfect', progress: 68, tone: 'sage', short: 'GE' },
    { title: 'Business English', level: 'B2', lesson: 'Урок 9 · Negotiations', progress: 42, tone: 'sand', short: 'BE' },
  ];
  return (
    <>
      <section className="welcome-row">
        <div><span className="overline">ПОНЕДЕЛЬНИК, 20 ДЕКАБРЯ</span><h1>Добрый день, Анна</h1></div>
        <button className="primary-button"><Icon name="calendar" size={18} /> Расписание</button>
      </section>
      <section className="stats-grid">
        <article className="stat-card"><div className="stat-icon sage"><Icon name="book" /></div><div><span>Активные курсы</span><strong>2</strong></div></article>
        <article className="stat-card"><div className="stat-icon amber"><Icon name="check" /></div><div><span>Завершено уроков</span><strong>27</strong></div></article>
        <article className="stat-card"><div className="stat-icon blue"><Icon name="clock" /></div><div><span>Учебное время</span><strong>42 ч</strong></div></article>
        <article className="stat-card"><div className="stat-icon rose"><Icon name="message" /></div><div><span>Новых слов</span><strong>318</strong></div></article>
      </section>
      <div className="dashboard-grid">
        <section className="panel courses-panel">
          <div className="panel-heading"><div><span className="overline">МОЁ ОБУЧЕНИЕ</span><h2>Активные курсы</h2></div><button className="text-button">Все курсы <Icon name="chevron" size={15} /></button></div>
          <div className="course-list">
            {courses.map((course) => (
              <article className="course-card" key={course.title}>
                <div className={`course-cover ${course.tone}`}><span>{course.short}</span><small>{course.level}</small></div>
                <div className="course-info"><div><h3>{course.title}</h3><span>{course.level}</span></div><p>{course.lesson}</p><div className="progress-line"><span><i style={{ width: `${course.progress}%` }} /></span><b>{course.progress}%</b></div></div>
                <button className="course-action" aria-label={`Продолжить ${course.title}`}><Icon name="chevron" size={18} /></button>
              </article>
            ))}
          </div>
        </section>
        <section className="panel progress-panel">
          <div className="panel-heading"><div><span className="overline">ОБЩИЙ РЕЗУЛЬТАТ</span><h2>Мой прогресс</h2></div></div>
          <div className="progress-content"><ProgressRing value={68} /><div className="progress-label"><span>Уровень</span><strong>B1 Intermediate</strong><small>До B2 осталось 124 балла</small></div></div>
          <div className="weekly-chart">
            {[48, 72, 58, 88, 64, 42, 28].map((height, index) => <div key={index}><span style={{ height: `${height}%` }} className={index === 3 ? 'active' : ''} /><small>{['Пн','Вт','Ср','Чт','Пт','Сб','Вс'][index]}</small></div>)}
          </div>
        </section>
      </div>
      <div className="bottom-grid">
        <section className="panel task-panel">
          <div className="panel-heading"><div><span className="overline">БЛИЖАЙШИЕ ДЕДЛАЙНЫ</span><h2>Задания</h2></div></div>
          <div className="task-row"><div className="task-date"><strong>22</strong><span>ДЕК</span></div><div><h3>Writing: My dream job</h3><p>General English · до 18:00</p></div><span className="status amber-status">На проверке</span></div>
          <div className="task-row"><div className="task-date"><strong>24</strong><span>ДЕК</span></div><div><h3>Listening practice</h3><p>Business English · до 12:00</p></div><span className="status sage-status">Новый</span></div>
        </section>
        <section className="panel schedule-panel">
          <div className="panel-heading"><div><span className="overline">СЕГОДНЯ</span><h2>Расписание</h2></div></div>
          <div className="schedule-item"><time>18:30</time><div><h3>Speaking Club</h3><p>с М. Ивановой · Zoom</p></div><button>Перейти</button></div>
        </section>
      </div>
    </>
  );
}

function TeacherDashboard() {
  return (
    <>
      <section className="welcome-row"><div><span className="overline">ПОНЕДЕЛЬНИК, 20 ДЕКАБРЯ</span><h1>Добрый день, Мария</h1></div><button className="primary-button"><Icon name="plus" size={18} /> Новое занятие</button></section>
      <section className="stats-grid">
        <article className="stat-card"><div className="stat-icon sage"><Icon name="users" /></div><div><span>Мои ученики</span><strong>48</strong></div></article>
        <article className="stat-card"><div className="stat-icon amber"><Icon name="message" /></div><div><span>Работ на проверке</span><strong>12</strong></div></article>
        <article className="stat-card"><div className="stat-icon blue"><Icon name="calendar" /></div><div><span>Занятий на этой неделе</span><strong>8</strong></div></article>
        <article className="stat-card"><div className="stat-icon rose"><Icon name="check" /></div><div><span>Проверено в этом месяце</span><strong>86</strong></div></article>
      </section>
      <div className="dashboard-grid">
        <section className="panel courses-panel">
          <div className="panel-heading"><div><span className="overline">МОИ КЛАССЫ</span><h2>Ближайшие занятия</h2></div><button className="text-button">Все классы <Icon name="chevron" size={15} /></button></div>
          {[['18:30','B1 · Group 4','Speaking practice','12 учеников'],['20:00','A2 · Group 2','Present Perfect','10 учеников']].map((item) => (
            <div className="teacher-class" key={item[1]}><time>{item[0]}</time><div className="class-mark">{item[1].slice(0,2)}</div><div><h3>{item[2]}</h3><p>{item[1]} · {item[3]}</p></div><button className="text-button">Материалы</button></div>
          ))}
        </section>
        <section className="panel progress-panel">
          <div className="panel-heading"><div><span className="overline">ПРОГРЕСС КЛАССА</span><h2>Активность</h2></div></div>
          <div className="weekly-chart teacher-chart">{[44,66,58,82,72,38,20].map((height,index)=><div key={index}><span style={{height:`${height}%`}} className={index===3?'active':''}/><small>{['Пн','Вт','Ср','Чт','Пт','Сб','Вс'][index]}</small></div>)}</div>
        </section>
      </div>
      <section className="panel review-panel"><div className="panel-heading"><div><span className="overline">ТРЕБУЕТ ВНИМАНИЯ</span><h2>Работы на проверке</h2></div></div>
        {[['АС','Анна Смирнова','Writing: My dream job','Сегодня, 16:40'],['ДК','Дмитрий Крылов','Listening practice','Вчера, 20:15']].map((row)=><div className="review-row" key={row[1]}><div className="avatar">{row[0]}</div><div><h3>{row[1]}</h3><p>{row[2]}</p></div><time>{row[3]}</time><button className="text-button">Открыть</button></div>)}
      </section>
    </>
  );
}

function AdminDashboard() {
  return (
    <>
      <section className="welcome-row"><div><span className="overline">ПОНЕДЕЛЬНИК, 20 ДЕКАБРЯ</span><h1>Панель администратора</h1></div><button className="primary-button"><Icon name="plus" size={18} /> Добавить пользователя</button></section>
      <section className="stats-grid">
        <article className="stat-card"><div className="stat-icon sage"><Icon name="users" /></div><div><span>Всего пользователей</span><strong>1 284</strong></div></article>
        <article className="stat-card"><div className="stat-icon amber"><Icon name="book" /></div><div><span>Активных курсов</span><strong>36</strong></div></article>
        <article className="stat-card"><div className="stat-icon blue"><Icon name="calendar" /></div><div><span>Активных занятий</span><strong>124</strong></div></article>
        <article className="stat-card"><div className="stat-icon rose"><Icon name="message" /></div><div><span>Новых обращений</span><strong>18</strong></div></article>
      </section>
      <div className="dashboard-grid">
        <section className="panel courses-panel">
          <div className="panel-heading"><div><span className="overline">АКТИВНОСТЬ</span><h2>Рост пользователей</h2></div><button className="text-button">За год <Icon name="chevron" size={15} /></button></div>
          <div className="admin-chart">
            {[42,54,48,65,58,74,69,84,78,92,88,96].map((height,index)=><div key={index}><span style={{height:`${height}%`}}/><small>{['Ян','Фев','Мар','Апр','Май','Июн','Июл','Авг','Сен','Окт','Ноя','Дек'][index]}</small></div>)}
          </div>
        </section>
        <section className="panel progress-panel">
          <div className="panel-heading"><div><span className="overline">СОСТАВ БАЗЫ</span><h2>Пользователи</h2></div></div>
          <div className="role-distribution"><div className="role-bar"><span className="student" style={{width:'68%'}}/><span className="teacher" style={{width:'19%'}}/><span className="admin" style={{width:'13%'}}/></div>
            <div className="role-stat"><span><i className="student"/>Студенты</span><strong>872</strong></div><div className="role-stat"><span><i className="teacher"/>Преподаватели</span><strong>244</strong></div><div className="role-stat"><span><i className="admin"/>Администраторы</span><strong>168</strong></div>
          </div>
        </section>
      </div>
      <section className="panel review-panel"><div className="panel-heading"><div><span className="overline">ПОСЛЕДНИЕ СОБЫТИЯ</span><h2>Управление системой</h2></div></div>
        {[['ЕК','Екатерина Кузнецова','Создала курс «IELTS Preparation»','12 минут назад'],['ОВ','Олег Волков','Добавил 4 новых ученика','38 минут назад'],['АС','Анна Смирнова','Оплатила подписку','1 час назад']].map((row)=><div className="review-row" key={row[1]}><div className="avatar">{row[0]}</div><div><h3>{row[1]}</h3><p>{row[2]}</p></div><time>{row[3]}</time><button className="text-button">Подробнее</button></div>)}
      </section>
    </>
  );
}

function Dashboard({ role, onLogout }) {
  const [active, setActive] = useState(roleConfig[role].nav[0]);
  const [, setSearch] = useState('');
  return (
    <main className="dashboard-layout">
      <Sidebar role={role} active={active} setActive={setActive} onLogout={onLogout} />
      <div className="dashboard-main">
        <Header role={role} onSearch={setSearch} />
        <div className="dashboard-content">
          {role === 'student' && <StudentDashboard />}
          {role === 'teacher' && <TeacherDashboard />}
          {role === 'admin' && <AdminDashboard />}
        </div>
      </div>
    </main>
  );
}

function App() {
  const [session, setSession] = useState(
    () => localStorage.getItem('lingua-role') || sessionStorage.getItem('lingua-role')
  );
  function login(role, remember) {
    if (remember) {
      localStorage.setItem('lingua-role', role);
      sessionStorage.removeItem('lingua-role');
    } else {
      sessionStorage.setItem('lingua-role', role);
      localStorage.removeItem('lingua-role');
    }
    setSession(role);
  }
  function logout() {
    localStorage.removeItem('lingua-role');
    sessionStorage.removeItem('lingua-role');
    setSession(null);
  }
  return session ? <Dashboard role={session} onLogout={logout} /> : <Login onLogin={login} />;
}

createRoot(document.getElementById('root')).render(<App />);
