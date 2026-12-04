import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  imports: [FormsModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css',
})
export class SearchBar {
  input = signal('');

  redirect(query : string) {
    if (query.trim() != ""){
      console.log(this.input())
      window.location.href = `https://www.duckduckgo.com/search?q=${encodeURIComponent(query.trim())}`
    }
  }
}
