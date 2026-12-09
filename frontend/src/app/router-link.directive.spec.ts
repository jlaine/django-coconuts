import { By } from '@angular/platform-browser';
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLinkDirective } from './router-link.directive';
import { TestBed } from '@angular/core/testing';

import { RouterMock } from './router.service.mock';
import { RouterService } from './router.service';

@Component({
    imports: [RouterLinkDirective],
    changeDetection: ChangeDetectionStrategy.Eager,
    template: `<a routerLink="/2024/">2024<a>`
})
class RouterLinkTestComponent { }

describe('RouterLinkDirective', () => {
    let router: RouterService;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [RouterLinkTestComponent],
            providers: [
                {
                    provide: RouterService,
                    useClass: RouterMock,
                }
            ]
        }).compileComponents();

        router = TestBed.inject(RouterService);
        vi.spyOn(router, 'go').mockReturnValue(undefined);
    });

    it('should work without path prefix', () => {
        const fixture = TestBed.createComponent(RouterLinkTestComponent);
        const link: HTMLAnchorElement = fixture.debugElement.query(By.css('a')).nativeElement;
        expect(link.pathname).toBe('/2024/');

        link.click();
        expect(router.go).toHaveBeenCalledExactlyOnceWith('/2024/');
    });

    it('should work with path prefix', () => {
        router.pathPrefix = '/someprefix';
    
        const fixture = TestBed.createComponent(RouterLinkTestComponent);
        const link: HTMLAnchorElement = fixture.debugElement.query(By.css('a')).nativeElement;
        expect(link.pathname).toBe('/someprefix/2024/');

        link.click();
        expect(router.go).toHaveBeenCalledExactlyOnceWith('/2024/');
    });

});
