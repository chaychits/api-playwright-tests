import {test} from '@playwright/test';
const urlApi = 'https://apichallenges.eviltester.com';

export class HeartBeatService {
    constructor (request) {
    
        this.request = request;
    
    }

        // Бизнес-сценарии для эндпоинта
        async get(token) {
            return test.step('GET /heartbeat', async() => {

                const response = await this.request.get(`${urlApi}/heartbeat`, {
        headers: {
            'x-challenger': token
        }
    });

                const headers = response.headers();
                const body = await response.text();  
                const status = response.status();  
        
        return {body, headers, status};
    })
}


        async patch(token) {
            return test.step('PATCH/heartbeat (500)', async() => {

                const response = await this.request.patch(`${urlApi}/heartbeat`, {
        headers: {
            'x-challenger': token
        }
    });

                const headers = response.headers();
                const body = await response.text();  
                const status = response.status();  
        
        return {body, headers, status};
    })
}

        async trace(token) {
            return test.step('TRACE /heartbeat (501)', async() => {

                const response = await this.request.fetch(`${urlApi}/heartbeat`, {
                    headers: {
            'x-challenger': token
        },
                    method: 'TRACE', 
                })

                const headers = response.headers();
                const body = await response.text();  
                const status = response.status();  
        
        return {body, headers, status};
    })
}


    async deleteHeartbeat(token) {
            return test.step('DELETE /heartbeat (405)', async() => {

                const response = await this.request.delete(`${urlApi}/heartbeat`, {
        headers: {
            'x-challenger': token
        }
    })

                const headers = response.headers();
                const body = null
                const status = response.status();  
        
        return {body, headers, status};
    })
}
}