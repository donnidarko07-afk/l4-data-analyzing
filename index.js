export default (content) => {
  const rawData = typeof content === 'string' ? JSON.parse(content) : content;
  
  const users = Array.isArray(rawData) 
    ? rawData 
    : (rawData.users || Object.values(rawData).find(Array.isArray) || []);

  const allNames = users.map((u) => u.name).join(', ');
  console.log(`Пользователи: ${allNames}`);

  const usersOver30 = users
    .filter((u) => u.age > 30)
    .map((u) => u.name)
    .join(', ');
  console.log(`Пользователи после 30 лет: ${usersOver30}`);

  const sortedByLikes = [...users]
    .sort((a, b) => a.likes - b.likes)
    .map((u) => `${u.name}: ${u.likes}`)
    .join(', ');
  console.log(`Лайки и имя пользователя: ${sortedByLikes}`);

  const ruUsers = users
    .filter((u) => u.email && (u.email.endsWith('.ru') || u.email.endsWith('ru')))
    .map((u) => `{ id: ${u.id}, name: ${u.name} }`)
    .join(', ');
  console.log(`Ru пользователи: ${ruUsers}`);

  const tokyoRestaurants = users
    .filter((u) => u.city === 'Tokyo')
    .flatMap((u) => u.restaurants || [])
    .reduce((acc, r) => (acc.includes(r) ? acc : [...acc, r]), [])
    .sort()
    .join(', ');
  console.log(`Уникальные названия ресторанов в Токио: ${tokyoRestaurants}`);
};