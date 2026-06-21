import { Component, OnInit } from '@angular/core';
import { DrugService } from '../../../core/services/drug.service';
import { Drug } from '../../../core/models/drug.model';

@Component({
  selector: 'app-drugs',
  standalone: false,
  templateUrl: './drugs.component.html',
  styleUrl: './drugs.component.scss'
})
export class AdminDrugsComponent implements OnInit {
  drugs: Drug[] = [];
  current: Drug = this.empty();
  editing = false;
  search = '';
  loading = false;

  constructor(private svc: DrugService) {}
  ngOnInit() { this.load(); }

  empty(): Drug { return { name: '', category: '', price: 0, stock: 0 }; }

  load() {
    this.loading = true;
    this.svc.getAll().subscribe({ 
      next: d => { this.drugs = d; this.loading = false; }, 
      error: () => this.loading = false 
    });
  }

  filtered() {
    return this.drugs.filter(d =>
      d.name.toLowerCase().includes(this.search.toLowerCase()) ||
      d.category.toLowerCase().includes(this.search.toLowerCase()));
  }

  edit(d: Drug) { this.current = { ...d }; this.editing = true; }
  cancel() { this.current = this.empty(); this.editing = false; }

  save() {
    const op = this.editing && this.current.id
      ? this.svc.update(this.current.id, this.current)
      : this.svc.add(this.current);
    op.subscribe({ next: () => { this.cancel(); this.load(); } });
  }

  remove(id: number) {
    if (!confirm('Delete this drug?')) return;
    this.svc.delete(id).subscribe(() => this.load());
  }
}