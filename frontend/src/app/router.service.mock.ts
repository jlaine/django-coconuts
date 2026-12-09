import { ReplaySubject } from 'rxjs';

import { RouterService } from './router.service';

export class RouterMock implements Pick<RouterService, 'path$' | 'pathPrefix' | 'go'> {
    path$ = new ReplaySubject<string>();
    pathPrefix = '';

    constructor() {
        this.path$.next('/');
    }

    go(path: string) {
        this.path$.next(path);
    }
}
