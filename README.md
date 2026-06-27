# Правила и регламент

- [Экзамен: правила, рекомендации и порядок проведения](https://hexly.notion.site/d9289c18871c44508bc7c7f05a51d94f)

## Задание

Ваша задача написать консольную утилиту, которая анализирует переданные файлы с информацией о пользователях и выводит на экран некоторую статистику по данным. Файлы хранятся в директории *\_\_fixtures\_\_* в формате `JSON`. Они используются для тестов и понадобятся вам, для запуска и проверки утилиты в терминале. Вся информация уже прочитана и содержится в константе `content`. Вам остается только написать и экспортировать по умолчанию функцию в файле *index.js*, которая принимает данные в виде строки и работает с ними. Программа выводит строки в консоль, каждая строчка является решением определенного шага. Таким образом 5 шагов предполагает 5 строчек в консоли.

Пример запуска утилиты:

```bash
# запуск команды в терминале
bin/users.js __fixtures__/data1.json

# вывод всех 5 задач сразу
Пользователи: Charlie, Grace, Eve, Grace, Jack, David, Charlie, Emily, Emma, Daniel
Пользователи до 30 лет: Charlie, Grace, David, Charlie, Emily, Daniel
Лайки и имя пользователя: Daniel: 12, Samuel: 27, Michael: 35, Alice: 41, Sophia: 48, John: 57, Bob: 64, Kate: 69, Olivia: 80, Henry: 92 Emma: 96, Charlie: 80, Emily: 75, Jack: 72, Charlie: 43, Grace: 40, Grace: 29, Daniel: 28, Eve: 25, David: 4
Gmail пользователи: { id: 3, name: Eve }, { id: 4, name: Grace }, { id: 8, name: Emily }
Уникальные имена друзей из Берлина: Alice, Bob, Charlie, Daniel, David, Emily, Emma, Frank, Henry, Ivy, Jack, John, Kate, Michael, Samuel, Sophia
```

Вывод содержит фиксированный набор строчек (Имя, Лайки, ...), каждая из которых соответствует какой-то агрегированной информации по данным из файла. Например, первая строчка содержит имя пользователя в переданном файле. Значения в этих строчках зависят от данных внутри переданного файла. В примере выше это *Charlie, Grace, Eve, Grace, Jack, David, Charlie, Emily, Emma, Daniel*, в вашем случае может быть другое, зависит от того, с каким файлом ведется работа.

Каждая строчка в выводе утилиты, представляет собой небольшое отдельное вычислительное задание. Вам предстоит решать эти задачи по очереди. Ниже список этих заданий:

### 1. Выведите имена всех пользователей

```bash
# запуск команды в терминале
bin/users.js __fixtures__/data1.json
# вывод 1 задачи
Пользователи: John, Alice, Michael, Sophia, Olivia, Daniel, Bob, Kate, Henry, Samuel
```

### 2. Дополните вывод: пользователи, чей возраст больше 30 лет

```bash
bin/users.js __fixtures__/data1.json
# дополняем нашу утилиту новым функционалом, теперь команда выводит сразу 2 задачи в терминале
Пользователи: John, Alice, Michael, Sophia, Olivia, Daniel, Bob, Kate, Henry, Samuel
Пользователи после 30 лет: Alice, Sophia, Olivia, Bob, Henry, Samuel
```

### 3. Дополните вывод: имя пользователя и количество его лайков, отсортированные по количеству лайков в порядке возрастания

```bash
bin/users.js __fixtures__/data1.json

Пользователи: John, Alice, Michael, Sophia, Olivia, Daniel, Bob, Kate, Henry, Samuel
Пользователи после 30 лет: Alice, Sophia, Olivia, Bob, Henry, Samuel
Лайки и имя пользователя: Daniel: 12, Samuel: 27, Michael: 35, Alice: 41, Sophia: 48, John: 57, Bob: 64, Kate: 69, Olivia: 80, Henry: 92 
```

### 4. Дополните вывод: имена и id всех пользователей, почта которых оканчивается на *ru*, в виде объекта

```bash
bin/users.js __fixtures__/data1.json

Пользователи: John, Alice, Michael, Sophia, Olivia, Daniel, Bob, Kate, Henry, Samuel
Пользователи после 30 лет: Alice, Sophia, Olivia, Bob, Henry, Samuel
Лайки и имя пользователя: Daniel: 12, Samuel: 27, Michael: 35, Alice: 41, Sophia: 48, John: 57, Bob: 64, Kate: 69, Olivia: 80, Henry: 92 
Ru пользователи: { id: 2, name: Alice }, { id: 4, name: Sophia }, { id: 5, name: Olivia }, { id: 9, name: Henry } 
```

### 5. Дополните вывод: уникальные (без повторений) названия ресторанов, среди пользователей из города *Tokyo*, отсортированные в алфавитном порядке

```bash
bin/users.js __fixtures__/data1.json

Пользователи: John, Alice, Michael, Sophia, Olivia, Daniel, Bob, Kate, Henry, Samuel
Пользователи после 30 лет: Alice, Sophia, Olivia, Bob, Henry, Samuel
Лайки и имя пользователя: Daniel: 12, Samuel: 27, Michael: 35, Alice: 41, Sophia: 48, John: 57, Bob: 64, Kate: 69, Olivia: 80, Henry: 92 
Ru пользователи: { id: 2, name: Alice }, { id: 4, name: Sophia }, { id: 5, name: Olivia }, { id: 9, name: Henry }
Уникальные названия ресторанов в Токио: Restaurant A, Restaurant B, Restaurant C, Restaurant D, Restaurant E, Restaurant F, Restaurant G, Restaurant H, Restaurant I, Restaurant J, Restaurant K, Restaurant L, Restaurant M, Restaurant N, Restaurant O, Restaurant P, Restaurant Q, Restaurant R, Restaurant S, Restaurant T, Restaurant U, Restaurant V, Restaurant W, Restaurant X, Restaurant Y, Restaurant Z
```
