import {Routes, BrowserRouter, Route } from 'react-router-dom';
import SmartCounter from './exercises/SmartCounter';
import './App.css';
import TweetComposer from './exercises/TweetComposer';
import ThemeBox from './exercises/ThemeBox';
import PasswordInput from './exercises/PasswordInput';
import ProfileEditor from './exercises/ProfileEditor';
import ShoppingList from './exercises/ShoppingList';
import Quiz from './optional/Quiz';
import TaskBoard from './task-focus-board/TaskBoard';


function App() {
  return (
    <BrowserRouter>
      <Routes>
         <Route path="/smart-counter" element={<SmartCounter/>} />
         <Route path="/tweet-composer" element={<TweetComposer/>} />
         <Route path="/theme-box" element={<ThemeBox/>} />
         <Route path="/password-input" element={<PasswordInput/>} />
         <Route path="/profile-editor" element={<ProfileEditor/>} />
         <Route path="/shopping-list" element={<ShoppingList/>} />
         <Route path="/quiz" element={<Quiz/>} />
         <Route path="/task-board" element={<TaskBoard/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
