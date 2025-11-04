import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecetasPage } from './recetas-page';

describe('RecetasPage', () => {
  let component: RecetasPage;
  let fixture: ComponentFixture<RecetasPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecetasPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecetasPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
