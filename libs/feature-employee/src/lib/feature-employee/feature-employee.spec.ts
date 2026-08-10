import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FeatureEmployee } from './feature-employee';

describe('FeatureEmployee', () => {
  let component: FeatureEmployee;
  let fixture: ComponentFixture<FeatureEmployee>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeatureEmployee],
    }).compileComponents();

    fixture = TestBed.createComponent(FeatureEmployee);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
