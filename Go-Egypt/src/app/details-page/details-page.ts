<<<<<<< Updated upstream
import { Component, OnInit } from '@angular/core'; // 1. استيراد OnInit
=======
import { Component, OnInit, inject } from '@angular/core';
>>>>>>> Stashed changes
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

<<<<<<< Updated upstream
// 2. استيراد السيرفس والـ Interface من الملف الذي أنشأناه سابقاً
import { AttractionService, AttractionDetails } from '../services/attraction'; 

@Component({
  selector: 'app-details-page',
  standalone: true, // 3. إضافة Standalone
  imports: [CommonModule, RouterLink],
  templateUrl: './details-page.html',
  styleUrl: './details-page.css'
})
export class DetailsPage implements OnInit { // 4. تطبيق OnInit
  
  activeImageIndex = 0;
  
  // 5. حذف الداتا الثابتة، واستبدالها بمتغير سيستقبل الداتا
=======
import { AttractionService, AttractionDetails } from '../services/attraction';
import { ReviewService, ReviewDto, CreateReviewDto } from '../services/review.service';

@Component({
  selector: 'app-details-page',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './details-page.html',
  styleUrl: './details-page.css'
})
export class DetailsPage implements OnInit {

  activeImageIndex = 0;

>>>>>>> Stashed changes
  attractionDetails?: AttractionDetails;
  reviews: ReviewDto[] = [];

  // New review form
  newReview = {
    rating: 5,
    comment: ''
  };

  private reviewService = inject(ReviewService);

  // 6. عمل Inject للـ ActivatedRoute (لقراءة الـ ID) و الـ Service (لجلب الداتا)
  constructor(
    private route: ActivatedRoute,
    private attractionService: AttractionService
  ) { }

  // 7. عند تحميل الكومبوننت، نفذ هذا الكود
  ngOnInit(): void {
    // 8. اقرأ الـ 'id' من الـ URL
    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
<<<<<<< Updated upstream
      // 9. حوّل الـ id (اللي بيكون string) إلى رقم
      const id = +idParam; 
      
      // 10. استدعِ الفانكشن من السيرفس
=======
      const id = +idParam;

>>>>>>> Stashed changes
      this.attractionService.getAttractionById(id).subscribe(details => {
        // 11. عند وصول الداتا، خزّنها في المتغير
        this.attractionDetails = details;
<<<<<<< Updated upstream
        console.log(details); // تأكد أن الداتا وصلت في الـ Console
=======
        console.log(details);
      });

      // Load reviews for this attraction
      this.loadReviews(id);
    }
  }

  loadReviews(attractionId: number): void {
    this.reviewService.getAttractionReviews(attractionId).subscribe({
      next: (reviews) => {
        this.reviews = reviews;
      },
      error: (error) => {
        console.error('Error loading reviews:', error);
      }
    });
  }

  submitReview(): void {
    if (this.attractionDetails && this.newReview.comment.trim()) {
      const reviewData: CreateReviewDto = {
        attractionId: this.attractionDetails.id,
        rating: this.newReview.rating,
        comment: this.newReview.comment
      };

      this.reviewService.createReview(reviewData).subscribe({
        next: (review) => {
          this.reviews.unshift(review); // Add new review to top
          this.newReview = { rating: 5, comment: '' }; // Reset form
        },
        error: (error) => {
          console.error('Error submitting review:', error);
        }
>>>>>>> Stashed changes
      });
    }
  }

<<<<<<< Updated upstream
  // --- 12. تعديل فانكشنز الجاليري لتعمل مع الداتا الجديدة ---

  nextImage() {
    // نتأكد أن الداتا موجودة قبل محاولة قراءتها
=======
  nextImage() {
>>>>>>> Stashed changes
    if (this.attractionDetails && this.attractionDetails.gallery.length > 0) {
      this.activeImageIndex = (this.activeImageIndex + 1) % this.attractionDetails.gallery.length;
    }
  }

  prevImage() {
    if (this.attractionDetails && this.attractionDetails.gallery.length > 0) {
      this.activeImageIndex =
        this.activeImageIndex === 0 ? this.attractionDetails.gallery.length - 1 : this.activeImageIndex - 1;
    }
  }

  setImage(index: number) {
    this.activeImageIndex = index;
  }
}