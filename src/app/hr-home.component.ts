import { Component } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-hr-home',
  template: `
    <div style="padding: 20px; border: 2px dashed #2563eb; border-radius: 8px; background: #eff6ff;">
      <h2>👨‍💼 HR Micro-Frontend App (Port 4202)</h2>
      <p>Đây là Module Nhân sự (HR) được nạp động qua Native Federation!</p>
      <ul>
        <li>Danh sách nhân viên</li>
        <li>Quản lý bảng lương</li>
        <li>Chấm công</li>
      </ul>
    </div>
  `
})
export class HrHomeComponent {}
