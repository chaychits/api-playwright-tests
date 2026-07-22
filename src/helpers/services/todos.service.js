import { test } from '@playwright/test';

// todo
const urlApi = 'https://apichallenges.eviltester.com';

export class TodosService {
    constructor (request) {
        this.request = request;
    }
        // вспомогательные методы
    async parseJson(response) {
        return {
            body: await response.json(),
            headers: response.headers(),
            status: response.status()
    };
}

    async parseText(response) {
        return {
            body: await response.text(),
            headers: response.headers(),
            status: response.status()
        };
    }


    // Бизнес-сценарии для эндпоинта
    async getTodos(token){
        return test.step('get /todos', async () => {
            const response = await this.request.get(`${urlApi}/todos`, {
            headers: {
                'x-challenger': token
        }
    });
        return this.parseJson(response)    
        });
    }

    
async getTodo404(token) {
    return test.step('GET /todo', async () => {
        const response = await this.request.get(`${urlApi}/todo`, {
            headers: {
                'x-challenger': token
            }
        });

        const status = response.status();  
        
        return {status};
    });
}


async getTodosById(token, id) {
    return test.step(`GET /todos/${id}`, async () => {
    const response = await this.request.get(`${urlApi}/todos/${id}`,{
        headers: {
            'x-challenger': token
        }
    });

        return this.parseJson(response);

})
}

async getByFilter(token) {
    return test.step('GET /todos?doneStatus=true', async () => {
        const response = await this.request.get(
            `${urlApi}/todos?doneStatus=true`,
            {
                headers: {
                    'x-challenger': token
                }
            }
        );

        return this.parseJson(response);
    });
}

async 	createTodo(token, todo){
        return test.step('post /todos', async () => {
            const response = await this.request.post(`${urlApi}/todos`, {
            headers: {
                'x-challenger': token
        },
        data: todo 
    });
        
        return this.parseJson(response);
        });
    }

async updateTodo(token, id, todo) {
    return test.step('put/todos{id}', async () => {
        const response = await this.request.put(`${urlApi}/todos/${id}`, {
            headers: {
                'x-challenger': token
            },
            data: todo
        });

        return this.parseJson(response);
        });
}    

async postById(token, id, todo) {
    return test.step('post/todos{id}', async () => {
        const response = await this.request.post(`${urlApi}/todos/${id}`, {
            headers: {
                'x-challenger': token
            },
            data: todo
        });

        return this.parseJson(response);
    })
}

async deleteTodo(token, id) {
    return test.step('post/todos{id}', async () => {
        const response = await this.request.delete(`${urlApi}/todos/${id}`, {
            headers: {
                'x-challenger': token
            }
        });

        const headers = response.headers();
        const status = response.status();  
        
        const body = null;
        

        return { body, headers, status };
    })
};


	
async optionsTodos(token) {
    return test.step('options/todos{id}', async () => {
    const response = await this.request.fetch(`${urlApi}/todos`, {
    method: 'OPTIONS',
    headers: {
        'x-challenger': token
    }
        });

        const headers = await response.headers();
        const status = await response.status();        

        return { headers, status };
    })
};


async getXml(token) {
    return test.step('GET/todos_XML', async () => {
    const response = await this.request.get(`${urlApi}/todos`, {
    headers: {
        'x-challenger': token,
        'Accept': 'application/xml'
    }
        });

        return this.parseText(response);
    })
};


async getJson(token) {
    return test.step('GET/todos_JSON', async () => {
    const response = await this.request.get(`${urlApi}/todos`, {
    headers: {
        'x-challenger': token,
        'Accept': 'application/json'
    }
        });

        const headers = await response.headers();
        const status = await response.status();        

        return { headers, status };
    })
};


async getXmlPreferred(token) {
    return test.step('GET/todos_XML_pref', async () => {
    const response = await this.request.get(`${urlApi}/todos`, {
    headers: {
        'x-challenger': token,
        'Accept': 'application/xml, application/json'
    }
        });

    return this.parseText(response);
    })
};

async getJsonDefault(token) {
    return test.step('GET//todos_no_accept', async () => {
    const response = await this.request.fetch(`${urlApi}/todos`, {
    headers: {
        'x-challenger': token,
    }
        });

        const headers = response.headers();
        const status = response.status();  
        

        return {headers, status};
    })
};

async getGzip(token) {
    return test.step('GET/todos_GZIP', async () => {
    const response = await this.request.get(`${urlApi}/todos`, {
    headers: {
        'x-challenger': token,
        'Accept': 'application/gzip'
    }
        });

        return this.parseText(response);    
    })
};

async postXml(token, todo) {
    return test.step('GET/todos_XML', async () => {
    const response = await this.request.post(`${urlApi}/todos`, {
    headers: {
        'x-challenger': token,
        'Content-Type': 'application/xml',
        'Accept': 'application/xml'
    },
            data: todo
        });


        return this.parseText(response);
    })
};

}








