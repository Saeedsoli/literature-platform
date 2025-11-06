import bookSupplement from './book-supplement'
import chapter16 from './chapter-16'
import podcast from './podcast'
import article from './article'
import author from './author' // <-- این خط اضافه شده است

export const schemaTypes = [
  // محتوای اصلی پلتفرم
  article,
  podcast,
  
  // محتوای تکمیلی کتاب
  bookSupplement,
  chapter16,

  // مدل‌های داده‌ای
  author,
]