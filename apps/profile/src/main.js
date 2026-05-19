import { createRoot } from 'react-dom/client';
import ProfileApp from './ProfileApp';

const rootElement = document.getElementById('profile-root');

// Запуск происходит только при наличии корневого элемента для изоляции
if (rootElement) {
  const root = createRoot(rootElement);
  root.render(<ProfileApp />);
}