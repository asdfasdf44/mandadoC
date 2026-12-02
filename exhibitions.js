import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getDatabase, ref, onValue, runTransaction } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBqSdlvjEOXN1OwKGuowX-rAO_lFhbDxIs",
  authDomain: "mexpo-views.firebaseapp.com",
  databaseURL: "https://mexpo-views-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "mexpo-views",
  storageBucket: "mexpo-views.firebasestorage.app",
  messagingSenderId: "836057589232",
  appId: "1:836057589232:web:7b88b7366d9bfff19ba935"
};

const db = getDatabase(initializeApp(firebaseConfig));

document.querySelectorAll('[data-counter-display]').forEach(el => {
  const key = el.dataset.counterDisplay;
  onValue(ref(db, `views/${key}`), snapshot => {
    el.textContent = '조회 ' + (snapshot.val() || 0).toLocaleString('ko-KR');
  });
});

document.querySelectorAll('[data-counter]').forEach(link => {
  link.addEventListener('click', () => {
    const key = link.dataset.counter;
    const storageKey = `mexpo-view-${key}`;
    const today = new Date().toISOString().slice(0, 10);
    if (localStorage.getItem(storageKey) === today) return;
    localStorage.setItem(storageKey, today);
    runTransaction(ref(db, `views/${key}`), current => (current || 0) + 1);
  });
});

(function () {
  const buttons = document.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('[data-category]');
  buttons.forEach(button => button.addEventListener('click', () => {
    buttons.forEach(item => { const selected = item === button; item.classList.toggle('active', selected); item.setAttribute('aria-pressed', String(selected)); });
    let count = 0;
    cards.forEach(card => { card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter; if (!card.hidden) count++; });
    document.querySelector('.result-count').textContent = count + '개의 공간';
  }));
})();
