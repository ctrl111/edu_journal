import React, { useState } from 'react';
import StudentsView from './components/StudentsView';
import SubjectsView from './components/SubjectsView';
import ClassesView from './components/ClassesView';
import ParentsView from './components/ParentsView';
import StudentParentsView from './components/StudentParentsView';
import EnrollmentsView from './components/EnrollmentsView';
import AssessmentsView from './components/AssessmentsView';

function App() {
  const [activeView, setActiveView] = useState('students');

  const views = {
    students: 'Ученики',
    subjects: 'Предметы',
    classes: 'Классы',
    parents: 'Родители',
    studentParents: 'Связи',
    enrollments: 'Регистрация',
    assessments: 'Оценки',
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Система управления журналом успеваемости</h1>
        <p>REST API клиентское приложение</p>
      </div>

      <div className="nav">
        {Object.entries(views).map(([key, label]) => (
          <button
            key={key}
            className={activeView === key ? 'active' : ''}
            onClick={() => setActiveView(key)}
          >
            {label}
          </button>
        ))}
      </div>

      {activeView === 'students' && <StudentsView />}
      {activeView === 'subjects' && <SubjectsView />}
      {activeView === 'classes' && <ClassesView />}
      {activeView === 'parents' && <ParentsView />}
      {activeView === 'studentParents' && <StudentParentsView />}
      {activeView === 'enrollments' && <EnrollmentsView />}
      {activeView === 'assessments' && <AssessmentsView />}
    </div>
  );
}

export default App;

