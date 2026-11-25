import { Component, OnInit, OnDestroy } from '@angular/core';
import { WeddingService } from '../../services/wedding.service';

@Component({
  selector: 'app-countdown',
  templateUrl: './countdown.component.html',
  styleUrls: ['./countdown.component.css']
})
export class CountdownComponent implements OnInit, OnDestroy {
  days=0;
  hours=0;
  minutes=0;
  seconds=0;

  private timerId? : ReturnType<typeof setInterval>;

  constructor(public WeddingService: WeddingService){}

  ngOnInit(): void{

    this.updateCountdown();

    this.timerId=setInterval(()=>{
      this.updateCountdown();
    },1000);
  }

  updateCountdown(): void{
    const targetDate = new Date(
      this.WeddingService.wedding.dateISO
    ).getTime();
    const differance= targetDate - Date.now();

    if(differance <=0 || !Number.isFinite(targetDate)){
      this.days=0;
      this.hours=0;
      this.minutes=0;
      this.seconds=0;
      return;
    }

    this.days = Math.floor(differance / (1000 * 60 * 60 * 24));
    this.hours = Math.floor(
      (differance / (1000 * 60 * 60)) % 24
    );
    this.minutes = Math.floor(
      (differance / (1000 * 60)) % 60
    );
    this.seconds = Math.floor(
      (differance / 1000) % 60
    );
  }

  ngOnDestroy(): void{
    if(this.timerId){
      clearInterval(this.timerId);
    }
  }
}
