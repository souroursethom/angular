import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { ConferenceList } from './conference-list';

describe('ConferenceList parent-child communication', () => {
  let fixture: ComponentFixture<ConferenceList>;
  let element: HTMLElement;

  beforeEach(async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date('2026-12-01T12:00:00'));
    await TestBed.configureTestingModule({
      imports: [ConferenceList],
    }).compileComponents();

    fixture = TestBed.createComponent(ConferenceList);
    await fixture.whenStable();
    element = fixture.nativeElement;
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('asks for a selection initially and updates the child when a title is clicked', async () => {
    const child = element.querySelector('app-conf-details')!;
    expect(child.textContent).toContain('Sélectionnez une conférence');

    const titles = element.querySelectorAll<HTMLButtonElement>('.conference-title');
    titles[1].click();
    await fixture.whenStable();
    expect(child.textContent).toContain('Signals Workshop');
    expect(child.textContent).toContain('Places disponibles : 6');

    titles[0].click();
    await fixture.whenStable();
    expect(child.textContent).toContain('Angular 21 Conference');
    expect(child.textContent).toContain('Places disponibles : 25');
  });

  it('updates both parent and child when the child emits an inscription', async () => {
    element.querySelector<HTMLButtonElement>('.conference-title')!.click();
    await fixture.whenStable();
    const child = element.querySelector('app-conf-details')!;

    child.querySelector<HTMLButtonElement>('button')!.click();
    await fixture.whenStable();
    expect(child.textContent).toContain('Places disponibles : 24');
    expect(element.querySelector('.conference-card')!.textContent).toContain('Places restantes : 24');

    element.querySelector<HTMLButtonElement>('.register-button')!.click();
    await fixture.whenStable();
    expect(child.textContent).toContain('Places disponibles : 23');
  });

  it('prevents registrations when a conference becomes full', async () => {
    element.querySelectorAll<HTMLButtonElement>('.conference-title')[1].click();
    await fixture.whenStable();
    const child = element.querySelector('app-conf-details')!;
    const button = child.querySelector<HTMLButtonElement>('button')!;
    for (let click = 0; click < 6; click++) {
      button.click();
      await fixture.whenStable();
    }
    expect(button.disabled).toBe(true);
    expect(child.textContent).toContain('Places disponibles : 0');
    const parentButton = element.querySelectorAll<HTMLButtonElement>('.register-button')[1];
    expect(parentButton.disabled).toBe(true);
    expect(parentButton.classList.contains('full')).toBe(true);
  });
});
