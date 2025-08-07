import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';


@Component({
  selector: 'app-feedback-form',
  standalone: false,
  templateUrl: './feedback-form.component.html',
  styleUrls: ['./feedback-form.component.scss']
})

export class FeedbackFormComponent {
 
  feedbackForm: FormGroup;
  todayDate = new Date().toISOString();
  clarteValue: number = 3; 

 /* constructor(private fb: FormBuilder, private http: HttpClient) {
    this.feedbackForm = this.fb.group({
      timestamp: [this.todayDate],
      nom: [''],
      email: [''],
      adresse: [''],
      telephone: [''],
      annee: [''],
      matiere: [''],
      clarte: [3],
      rythme: [''],
      comprehension: [''],
      difficultes: [''],
      problemesTechniques: [''],
      suggestions: [''],
      rdvResponsable: ['']
    });
  }*/
 constructor(private fb: FormBuilder, private http: HttpClient) {
  this.feedbackForm = this.fb.group({
    timestamp: [this.todayDate, Validators.required],
    nom: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    adresse: ['', Validators.required],
    telephone: ['', Validators.required],
    annee: ['', Validators.required],
    matiere: ['', Validators.required],
    clarte: [3, Validators.required],
    rythme: ['', Validators.required],
    comprehension: ['', Validators.required],
    difficultes: ['', Validators.required],
    problemesTechniques: ['', Validators.required],
    suggestions: ['', Validators.required],
    rdvResponsable: ['', Validators.required]
  });
}


  onSubmit() {
    const data = this.feedbackForm.value;

    this.http.post('http://localhost:5678/webhook/feedback-form', data).subscribe({
      next: () => {
      alert('Feedback envoyé avec succès !');
      this.feedbackForm.reset(); 
      this.feedbackForm.patchValue({
        clarte: 3,
        timestamp: new Date().toISOString()
      }); 
    },
      error: err => alert('Erreur lors de l’envoi.')
    });
  }

}
