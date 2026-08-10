import { Component, inject, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment.development';

@Component({
  standalone: true,
  selector: 'app-hr-home',
  template: `
    <div style="padding: 20px; border: 2px dashed #2563eb; border-radius: 8px; background: #eff6ff;">
      <h2>👨‍💼 HR Micro-Frontend App (Port 4202)</h2>
      <p>Đây là Module Nhân sự (HR) được nạp động qua Native Federation!</p>
      
      <h3>📡 Kết quả gọi API test từ Node BFF Server ({{ apiUrl }}/hr/employees):</h3>
      @if (loading()) {
        <p>Đang tải dữ liệu từ BFF Server...</p>
      } @else {
        <ul>
          @for (emp of employees(); track emp.id) {
            <li><b>{{ emp.name }}</b> - {{ emp.position }} (<i>{{ emp.department }}</i>)</li>
          }
        </ul>
      }
    </div>
  `
})
export class HrHomeComponent implements OnInit {
  private http = inject(HttpClient);
  apiUrl = environment.apiUrl;
  employees = signal<any[]>([]);
  loading = signal<boolean>(true);

  ngOnInit() {
    this.http.get<any>(`${this.apiUrl}/hr/employees`).subscribe({
      next: (res) => {
        this.employees.set(res.data || []);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Lỗi khi gọi API:', err);
        this.loading.set(false);
      }
    });
  }
}
