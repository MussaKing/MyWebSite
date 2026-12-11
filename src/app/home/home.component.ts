import { Component } from '@angular/core';
import {RouterLink} from "@angular/router";
import {TECHS} from "../tech/tech.data";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  skills = TECHS;

  services = [
    { title: 'Сервисы для здравоохранения', tag: 'PYTHON · C# · POSTGRESQL', description: 'Разрабатываю и сопровождаю информационные системы: API, интеграции, отчёты и работу с данными.' },
    { title: 'Мониторинг и боты', tag: 'MAX · TELEGRAM · PROMETHEUS', description: 'Настраиваю проверки доступности, уведомления о сбоях и автоматические сводки. Пишу ботов для команд и сообществ.' },
    { title: 'Веб- и Android-приложения', tag: 'ANGULAR · REACT · KOTLIN', description: 'Делаю веб-интерфейсы и мобильные приложения с офлайн-режимом, сохранением прогресса и синхронизацией.' },
    { title: 'Учебные продукты', tag: 'ЕГЭ · LINUX · DEVOPS', description: 'Разрабатываю практикумы, тесты и тренажёры: от информатики до работы с инфраструктурой.' }
  ];
}
