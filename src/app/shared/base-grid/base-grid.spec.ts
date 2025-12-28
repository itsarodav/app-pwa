import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BaseGrid } from './base-grid';

describe('BaseGrid', () => {
  let component: BaseGrid;
  let fixture: ComponentFixture<BaseGrid>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BaseGrid]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BaseGrid);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
