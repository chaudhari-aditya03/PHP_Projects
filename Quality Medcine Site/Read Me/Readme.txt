To Download and Use:


Create the Main Folder: 
Create a new folder on your computer, for example, QualityMedigenWebsite.


Create Subfolders: Inside QualityMedigenWebsite, 
create the following empty folders: css, js, images.


Save HTML Files:


Copy the content of "1. index.html" and save it as index.html directly inside QualityMedigenWebsite.


Copy the content of "2. aboutus.html" and save it as aboutus.html directly inside QualityMedigenWebsite.


Copy the content of "3. products.html" and save it as products.html directly inside QualityMedigenWebsite.


Copy the content of "4. quality-compliance.html" and save it as quality-compliance.html directly inside QualityMedigenWebsite.


Copy the content of "5. contact.html" and save it as contact.html directly inside QualityMedigenWebsite.


Save CSS File:


Copy the content of "6. css/style.css" and save it as style.css inside the css folder.


Save JavaScript File:


Copy the content of "7. js/script.js" and save it as script.js inside the js folder.


Add Your Images:


Go into the images folder.


Crucially, replace the placeholder images! 
The current src attributes in the HTML and script.js point to generic placehold.co URLs or generic paths like images/product-tablet-1.jpg.


For the main images (Home page background, About Us team/facility, Contact map): Save your actual images (e.g., my-lab-bg.jpg, my-team-photo.jpg, my-location-map.jpg) into the images folder. Then, open index.html, aboutus.html, and contact.html and update the src attributes of the <img> tags to point to your new image filenames (e.g., <img src="images/my-lab-bg.jpg"...>).


For Product Images: Save your 10 product images for each category (e.g., tablet-1.jpg, tablet-2.jpg, capsule-1.jpg, etc.) into the images folder. Then, open js/script.js and update the image property for each item in productCategoriesData to point to your actual image filenames (e.g., image: 'images/your-actual-tablet-1.jpg').


Self-correction: I've updated the script.js to use specific placeholder image names like product-tablet-1.jpg so it's clearer where you need to place your actual files.