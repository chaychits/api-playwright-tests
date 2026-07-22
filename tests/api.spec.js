import { test } from '../src/helpers/fixtures/index';
import { expect } from '@playwright/test';
import { TodoBuilder } from '../src/helpers/builders/todo.js';



let token
let location

const EXISTING_ID = 1;
const INVALID_ID = 99999;

test.beforeAll(async ({ api }) => {
    const urlApi = 'https://apichallenges.eviltester.com';
    const response = await api.challenger.post();
    token = response.headers['x-challenger']
    location = response.headers['location'];

    console.log(`${urlApi}${location}`)

    expect(response.headers['x-challenger']).toBeDefined();
});


// Тест 1 Создание нового сеанса /challenger

test('POST /challenger (201) Created @post', async ({api}) => {
    const response = await api.challenger.post();
    
    expect(response.status).toBe(201);
});


// Тест 3 Получение списка задач в JSON формате с прогрессом /challenges
test('GET /challenges (200) OK @get', async ({api}) => {
    const response = await api.challenges.get(token);

    const {body, headers} = await api.challenges.get(token)

    expect(response.status).toBe(200)
    expect(response.body.challenges).toBeDefined()
});


// Тест 4 Получение списка задач в JSON /todos

test('Get/todos (200) OK @get', async ({api}) => {
    const response = await api.todos.getTodos(token);

    expect(response.status).toBe(200);
    expect(response.body.todos).toBeDefined();
    expect(Array.isArray(response.body.todos)).toBeTruthy();
});


// Тест 5 Неверныый эндпойнт /todos

test('Get/todo (404) @get', async ({api}) => {
    const response = await api.todos.getTodo404(token);

    expect(response.status).toBe(404);
    
});

// Тест 6 Существующая задача /todos

test('Get/todos/1 (200) @get', async ({api}) => {
    const response = await api.todos.getTodosById(token, EXISTING_ID);

    const [todo] = response.body.todos;

    expect(response.status).toBe(200);
    expect(todo.id).toBe(1);
    expect(todo.title).toBeDefined();
    
});

// Тест 7 Неверный Id задачи /todos

test('Get/todos (404) @get', async ({api}) => {
    const response = await api.todos.getTodosById(token, INVALID_ID);

    expect(response.status).toBe(404);  
    
});


// Тест 8 Создание задачи /todos

test('POST /todos (201) @post', async ({ api }) => {
    const todo = new TodoBuilder()
        .withTitle('A title')
        .withDoneStatus(true)
        .withDescription('my description')
        .build();

    const response = await api.todos.createTodo(token, todo);

    expect(response.status).toBe(201);
    expect(response.body.title).toBe(todo.title);
    expect(response.body.doneStatus).toBe(todo.doneStatus);
    expect(response.body.description).toBe(todo.description);
});

// Тест 9 Проверяет выполненные задачи /todos

test('GET /todos (200) @get', async ({api}) => {
    const response = await api.todos.getByFilter(token);

    expect(response.status).toBe(200);
    expect(response.body.todos).toBeDefined();
    
    response.body.todos.forEach(todo => {
        expect(todo.doneStatus).toBe(true);
    });
    });

// Тест 10 Неверный doneStatus /todos

test('POST /todos (400) doneStatus @post', async ({ api }) => {
    const todo = new TodoBuilder()
        .withTitle('A title')
        .withDoneStatus(55)
        .withDescription('my description')
        .build();

    const response = await api.todos.createTodo(token, todo);

    expect(response.status).toBe(400);

});

// Тест 11 Title превышает допустимые 50 символов /todos

test('POST /todos (400) title too long @post', async ({ api }) => {
    const todo = new TodoBuilder()
        .withTitle('A title title long tirfjremjwoiemjgoiwemjgwo;egow;eng;sengeng[weoigrknw[eogrwegrn]weognwoegnweogle')
        .withDoneStatus(true)
        .withDescription('my description')
        .build();

    const response = await api.todos.createTodo(token, todo);

    expect(response.status).toBe(400);

});

// Тест 12  Description превышает допустимые 200 символов /todos

test('POST /todos (400) description too long @post', async ({ api }) => {
    const todo = new TodoBuilder()
        .withTitle('A title title')
        .withDoneStatus(true)
        .withDescription('my descrknlnlnlllllllshweiofhwoiehoiwefhoiwefhoiewfhoiewohfiefhiofhniofhoihfoinhoihnviosednhvoisdnvoisdvnisdoivnsodivnllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllllnlknlnlnlnlnnbljlbj kjbkjjkbkbjkbjkbjkbjkbjkbjkbjkbkjbkjbjkbjkbkjbkjbkjbkjbkjbkbkiption')
        .build();

    const response = await api.todos.createTodo(token, todo);

    expect(response.status).toBe(400);

});

// Тест 13  Создание задачи с максимально допустимым размером title и description /todos

test('POST /todos (201) max out content @post', async ({ api }) => {
    
    const counterString50 =
    "2*4*6*8*11*14*17*20*23*26*29*32*35*38*41*44*47*50*";
    const counterString200 = 'b'.repeat(200);
    const todo = new TodoBuilder()
        .withTitle(counterString50)
        .withDoneStatus(true)
        .withDescription(counterString200)
        .build();

    const response = await api.todos.createTodo(token, todo);
    expect(response.status).toBe(201);
    expect(counterString50.length).toBe(50);
    expect(counterString200.length).toBe(200);

});

// Тест 14 Пустая строка в title должна вернуть ошибку /todos

test('POST /todos (400) empty title @post', async ({ api }) => {
    const todo = new TodoBuilder()
        .withTitle('')
        .withDoneStatus(true)
        .withDescription('b'.repeat(200))
        .build();

    const response = await api.todos.createTodo(token, todo);

    expect(response.status).toBe(400);
});

// Тест 15 Текст слишком длинный 5000 символов /todos

test('POST /todos (413) content too long @post', async ({api}) => {
    const todo = new TodoBuilder()
    .withTitle('A')
    .withDoneStatus(true)
    .withDescription('a'.repeat(5000))
    .build();

    const response = await api.todos.createTodo(token, todo);

    expect(response.status).toBe(413)
});

// Тест 16 Создание Todo с некорректными данными /todos

test('POST /todos (400) extra @post', async({api}) => {
    const todo = {
        title: 'A title',
        doneStatus: true,
        description: 'My description',
        priority: 'high' 
    };

    const response = await api.todos.createTodo(token, todo)

    expect(response.status).toBe(400)
});

// Тест 17 Обновление не существующей задачи /todos

test('PUT /todos/{id} (400) @put', async ({api}) => {
    const todo = new TodoBuilder()
    .withTitle('A')
    .withDoneStatus(true)
    .withDescription('a'.repeat(6))
    .build();

    const response = await api.todos.updateTodo(token, INVALID_ID, todo)

    expect(response.status).toBe(400)

})

// Тест 18 Обновление задачи частично /todos

test('POST /todos/{id} (200) @post', async ({ api }) => {
    
    const getResponse = await api.todos.getTodosById(token, EXISTING_ID);
    expect(getResponse.status).toBe(200);

    const todo = getResponse.body.todos[0];

    
    const updatedTodo = {
        title: 'Updated title',
        doneStatus: todo.doneStatus,
        description: todo.description
    };
    
    const updateResponse = await api.todos.postById(token, EXISTING_ID, updatedTodo);

    expect(updateResponse.status).toBe(200);
    expect(updateResponse.body.title).toBe('Updated title');
    expect(updateResponse.body.doneStatus).toBe(todo.doneStatus);
    expect(updateResponse.body.description).toBe(todo.description);
});


// Тест 19 Обновление не существующей задачи /todos

test('POST /todos/{id} (404)', async ({ api }) => {
    const updatedTodo = {
        title: 'Updated title',
        doneStatus: true,
        description: 'Updated description'
    };


    const response = await api.todos.postById(token, INVALID_ID, updatedTodo);

    expect(response.status).toBe(404);
});



// Тест 20 Обновление существующей задачи put /todos

test('PUT /todos/{id} full (200) @put', async ({ api }) => {
    
    const getResponse = await api.todos.getTodosById(token, EXISTING_ID);
    expect(getResponse.status).toBe(200);

    const todo = getResponse.body.todos[0];

    
    const updatedTodo = {
        title: 'Updated title put',
        doneStatus: false,
        description: 'something new'
    };

    const updateResponse = await api.todos.updateTodo(token, EXISTING_ID, updatedTodo);

    expect(updateResponse.status).toBe(200);
    expect(updateResponse.body.title).toBe('Updated title put');
    
});

// Тест 21 Обновление только title put /todos

test('PUT /todos/{id} partial (200) @put', async ({ api }) => {
    
    const getResponse = await api.todos.getTodosById(token, EXISTING_ID);
    expect(getResponse.status).toBe(200);

    const todo = getResponse.body.todos[0];

    
    const updatedTodo = {
        title: 'Updated title only put',      
    };

    const updateResponse = await api.todos.updateTodo(token, EXISTING_ID, updatedTodo);

    expect(updateResponse.status).toBe(200);
    expect(updateResponse.body.title).toBe('Updated title only put');
    expect(updateResponse.body.completed).toBe(todo.completed);
    expect(updateResponse.body.userId).toBe(todo.userId);
    
});



// Тест 22 Обновление без title put /todos
	
test('PUT /todos/{id} no title (400) @put', async ({ api }) => {
    
    const getResponse = await api.todos.getTodosById(token, EXISTING_ID);
    expect(getResponse.status).toBe(200);

    const todo = getResponse.body.todos[0];

    
    const updatedTodo = {
        
        doneStatus: false,
        description: 'something new'
    };

    const updateResponse = await api.todos.updateTodo(token, EXISTING_ID, updatedTodo);

    expect(updateResponse.status).toBe(400);
        
});

// Тест 23 Изменение id /todos

test('PUT /todos/{id} no amend id (400) @put', async ({ api }) => {
    
    const getResponse = await api.todos.getTodosById(token, EXISTING_ID);
    expect(getResponse.status).toBe(200);

    const todo = getResponse.body.todos[0];

    
    const updatedTodo = {
        id: 5,
        title: 'Updated title put',
        doneStatus: false,
        description: 'something new'
    };

    const updateResponse = await api.todos.updateTodo(token, EXISTING_ID, updatedTodo);

    expect(updateResponse.status).toBe(400);
        
});

// Тест 24 удаление таски /todos

test('DELETE /todos/{id} (200) @delete', async ({ api }) => {
    const todo = new TodoBuilder()
        .withTitle('A title')
        .withDoneStatus(true)
        .withDescription('my description')
        .build();

    const response = await api.todos.createTodo(token, todo);

    let taskDelete = response.body.id
    

    const deleteTodo = await api.todos.deleteTodo(token, taskDelete);

    const getResponse = await api.todos.getTodosById(token, taskDelete);

    expect(getResponse.status).toBe(404);
    expect(deleteTodo.status).toBe(200);

});


// Тест 24 проверка allow хэдера через options /todos


test('OPTIONS/todos (200) @options', async ({ api }) => {
    
    const response = await api.todos.optionsTodos(token);
    const allow = response.headers.allow

    expect(response.status).toBe(200);
    expect(allow).toContain("GET");

});

// Тест 25 Получение в формате xml /todos

test('GET /todos (200) XML @get', async ({ api }) => {
    
    const response = await api.todos.getXml(token);

    expect(response.status).toBe(200);
    expect(response.headers['content-type'])
        .toContain('application/xml');

});


// Тест 26 Получение в формате json /todos

test('GET /todos (200) JSON @get', async ({ api }) => {
    
    const response = await api.todos.getJson(token);

    expect(response.status).toBe(200);
    expect(response.headers['content-type'])
        .toContain('application/json');

});


// Тест 27 Получение предпочтительнов xml /todos

test('GET /todos (200) XML pref @get', async ({ api }) => {
    
    const response = await api.todos.getXmlPreferred(token);

    expect(response.status).toBe(200);
    expect(response.headers['content-type'])
        .toContain('application/xml');

});

// Тест 28 Получение предпочтительнов xml /todos

test('GET /todos (200) no accept @get', async ({ api }) => {
    
    const response = await api.todos.getJsonDefault(token);

    expect(response.status).toBe(200);
    expect(response.headers['content-type'])
        .toContain('application/json');

});


// Тест 29 Получение в формате GZIP 406 /todos

test('GET /todos (406) @get', async ({ api }) => {
    
    const response = await api.todos.getGzip(token);

    expect(response.status).toBe(406);
    expect(response.headers['content-type'])
        .toContain('application/json');

});

// Тест 30 Передача данных в xml /todos


test('POST /todos XML @post', async ({ api }) => {
    const todo = `
    <todo>
        <title>My Todo</title>
        <doneStatus>false</doneStatus>
        <description>My Description</description>
    </todo>`

    const response = await api.todos.postXml(token, todo);

    expect(response.headers['content-type']).toContain('application/xml')
});


// Тест 31 Проверка GET запрос /heartbeat

test('GET /heartbeat (204) @get', async ({ api }) => {
    
    const response = await api.heartbeat.get(token);
    
    expect(response.status).toBe(204);
    expect(response.body).toBe('');
    expect(response.headers).toBeDefined();
    
});

// Тест 32 Проверка PATCH запрос  /heartbeat

test('PATCH /heartbeat (500) @patch', async ({ api }) => {
    
    const response = await api.heartbeat.patch(token);
    
    expect(response.status).toBe(500);
    expect(response.body).toBeDefined();

    
});

//Тест 33 Проверка метода TRACE  /heartbeat 

test('TRACE /heartbeat (501) @trace', async ({ api }) => {
    
    const response = await api.heartbeat.trace(token);
    expect(response.status).toBe(501); 
    expect(response.body).toBeDefined();   
    
});

//Тест 34 Проверка DELETE запроса к /heartbeat 

test('DELETE /heartbeat (405) @delete', async ({ api }) => {
    
    const response = await api.heartbeat.deleteHeartbeat(token);
    
    expect(response.status).toBe(405);    
    
});


