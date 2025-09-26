// Прості тести без фреймворку
function assertEquals(actual, expected, msg){
  if (actual !== expected) throw new Error(msg + ` (expected ${expected}, got ${actual})`);
}

// 1) Перевірка формули (демо)
(function testDummyCompute(){
  let cost = 10;
  const grow = (x) => Math.floor(x * 1.5);
  cost = grow(cost);
  assertEquals(cost, 15, 'Ціна має зростати x1.5 з округленням вниз');
  console.log('OK: testDummyCompute');
})();

// 2) Перевірка збереження/читання з localStorage (емуляція)
(function testLocalStorage(){
  const store = {}; // емулятор
  const ls = {
    setItem(k,v){ store[k]=String(v); },
    getItem(k){ return store.hasOwnProperty(k) ? store[k] : null; }
  };
  ls.setItem('tf_tasks', JSON.stringify([{title:'demo', done:false}]));
  const parsed = JSON.parse(ls.getItem('tf_tasks'));
  assertEquals(Array.isArray(parsed), true, 'tf_tasks має бути масивом');
  assertEquals(parsed[0].title, 'demo', 'має зчитуватися перший елемент');
  console.log('OK: testLocalStorage');
})();
