// Image Class using ES6 Classes
class ImageItem {
    constructor(id, title, description, category, date, likes = 0, imageUrl) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.category = category;
        this.date = new Date(date);
        this.likes = likes;
        this.isLiked = false;
        this.imageUrl = imageUrl;
        this.thumbnailUrl = imageUrl;
    }

    formatDate() {
        return this.date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    incrementLikes() {
        this.likes++;
        this.isLiked = true;
        return this.likes;
    }

    decrementLikes() {
        this.likes = Math.max(0, this.likes - 1);
        this.isLiked = false;
        return this.likes;
    }

    matchesSearch(term) {
        const searchableText = `${this.title} ${this.description} ${this.category}`.toLowerCase();
        return searchableText.includes(term.toLowerCase());
    }
}

// Theme Manager Class
class ThemeManager {
    constructor() {
        this.currentTheme = localStorage.getItem('galleryTheme') || 'light-theme';
        this.init();
    }

    init() {
        this.applyTheme(this.currentTheme);
        this.setupEventListeners();
    }

    applyTheme(theme) {
        document.body.className = theme;
        this.currentTheme = theme;
        localStorage.setItem('galleryTheme', theme);
        this.updateThemeIcon();
    }

    toggleTheme() {
        const newTheme = this.currentTheme === 'light-theme' ? 'dark-theme' : 'light-theme';
        this.applyTheme(newTheme);
        
        document.body.classList.add('theme-transition');
        setTimeout(() => {
            document.body.classList.remove('theme-transition');
        }, 300);
    }

    updateThemeIcon() {
        const themeIcon = document.querySelector('.theme-icon');
        if (themeIcon) {
            themeIcon.textContent = this.currentTheme === 'light-theme' ? '🌙' : '☀️';
        }
    }

    setupEventListeners() {
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }
    }
}

// Image Data
const imageData = {
    nature: [
        { id: 1, title: 'Mountain Landscape', description: 'Beautiful mountain view with clouds over majestic peaks', date: '2023-05-15', likes: 12 },
        { id: 2, title: 'Forest Path', description: 'Sunlight filtering through ancient trees creating magical patterns', date: '2023-07-05', likes: 20 },
        { id: 3, title: 'Beach Sunset', description: 'Colorful sunset over the ocean with gentle waves', date: '2023-08-12', likes: 25 },
        { id: 4, title: 'Waterfall', description: 'Majestic waterfall cascading down rocky cliffs in the jungle', date: '2023-06-20', likes: 18 },
        { id: 5, title: 'Autumn Colors', description: 'Vibrant fall foliage painting the forest in warm hues', date: '2023-10-05', likes: 15 }
    ],
    architecture: [
        { id: 6, title: 'City Skyline', description: 'Modern city architecture illuminated at dusk', date: '2023-06-22', likes: 8 },
        { id: 7, title: 'Historic Building', description: 'Ancient architecture with intricate stone carvings', date: '2023-03-18', likes: 7 },
        { id: 8, title: 'Modern Bridge', description: 'Engineering marvel spanning the wide river', date: '2023-09-03', likes: 9 },
        { id: 9, title: 'Gothic Cathedral', description: 'Stunning gothic architecture with detailed stained glass', date: '2023-04-12', likes: 11 },
        { id: 10, title: 'Skyscraper', description: 'Glass and steel structure reaching for the clouds', date: '2023-11-08', likes: 6 }
    ],
    people: [
        { id: 11, title: 'Portrait Photography', description: 'Professional portrait captured in soft natural light', date: '2023-04-10', likes: 15 },
        { id: 12, title: 'Street Photography', description: 'Urban life moments captured in artistic black and white', date: '2023-02-28', likes: 11 },
        { id: 13, title: 'Group Portrait', description: 'Family gathering in the park during golden hour', date: '2023-10-30', likes: 6 },
        { id: 14, title: 'Cultural Festival', description: 'Traditional costumes and celebrations from around the world', date: '2023-07-18', likes: 14 },
        { id: 15, title: 'Children Playing', description: 'Joyful moments of childhood in the playground', date: '2023-05-22', likes: 9 }
    ],
    food: [
        { id: 16, title: 'Gourmet Pizza', description: 'Artisanal pizza with fresh organic ingredients', date: '2023-08-25', likes: 22 },
        { id: 17, title: 'Sushi Platter', description: 'Fresh sushi beautifully arranged by master chef', date: '2023-09-14', likes: 19 },
        { id: 18, title: 'Chocolate Dessert', description: 'Decadent chocolate cake with seasonal berries', date: '2023-10-30', likes: 27 },
        { id: 19, title: 'Fresh Salad', description: 'Colorful healthy salad bowl with exotic dressing', date: '2023-07-08', likes: 13 },
        { id: 20, title: 'Coffee Art', description: 'Specialty latte with intricate foam art design', date: '2023-11-05', likes: 16 }
    ],
    art: [
        { id: 21, title: 'Abstract Painting', description: 'Colorful abstract expressionism on large canvas', date: '2023-03-15', likes: 18 },
        { id: 22, title: 'Sculpture Garden', description: 'Modern sculptures in beautiful outdoor setting', date: '2023-06-10', likes: 12 },
        { id: 23, title: 'Street Art', description: 'Vibrant urban mural transforming city walls', date: '2023-08-22', likes: 21 },
        { id: 24, title: 'Digital Art', description: 'Futuristic digital creation exploring new mediums', date: '2023-11-12', likes: 15 },
        { id: 25, title: 'Pottery', description: 'Handcrafted ceramic pieces with unique glazes', date: '2023-04-18', likes: 10 }
    ],
    travel: [
        { id: 26, title: 'Paris Streets', description: 'Charming cobblestone streets of Paris, France', date: '2023-05-30', likes: 24 },
        { id: 27, title: 'Japanese Temple', description: 'Traditional temple nestled in Kyoto mountains', date: '2023-09-19', likes: 17 },
        { id: 28, title: 'Italian Coastline', description: 'Beautiful coastal view of Amalfi at sunset', date: '2023-07-25', likes: 20 },
        { id: 29, title: 'Desert Oasis', description: 'Peaceful oasis surrounded by endless sand dunes', date: '2023-02-14', likes: 13 },
        { id: 30, title: 'Mountain Village', description: 'Quaint alpine village with traditional architecture', date: '2023-10-08', likes: 11 }
    ],
    animals: [
        { id: 31, title: 'Wildlife Safari', description: 'Close-up of majestic animal in natural habitat', date: '2023-01-14', likes: 18 },
        { id: 32, title: 'Majestic Lion', description: 'Powerful lion resting in the African savannah', date: '2023-06-05', likes: 23 },
        { id: 33, title: 'Colorful Birds', description: 'Exotic tropical birds in lush rainforest canopy', date: '2023-08-30', likes: 16 },
        { id: 34, title: 'Underwater World', description: 'Vibrant marine life in pristine coral reef', date: '2023-04-25', likes: 19 },
        { id: 35, title: 'Domestic Pets', description: 'Adorable cats and dogs playing together', date: '2023-11-15', likes: 25 }
    ],
    technology: [
        { id: 36, title: 'Futuristic Tech', description: 'Cutting-edge technology devices of tomorrow', date: '2023-09-28', likes: 14 },
        { id: 37, title: 'Robotics', description: 'Advanced robotics performing complex tasks', date: '2023-07-12', likes: 17 },
        { id: 38, title: 'Virtual Reality', description: 'Immersive VR experience in digital worlds', date: '2023-10-20', likes: 12 },
        { id: 39, title: 'Smart Home', description: 'Connected home automation system interface', date: '2023-08-05', likes: 10 },
        { id: 40, title: 'Space Exploration', description: 'Satellite and space technology advancements', date: '2023-11-25', likes: 21 }
    ]
};

// Category-specific image URLs
const categoryImageUrls = {
    nature: [
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1640277430769-94faa79c1258?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1534396579421-7c278108bf83?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1558551254-4c9f25eab722?w=400&h=300&fit=crop'
    ],
    architecture: [
        'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1486718448742-163732cd1544?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1623061604158-d231042ff988?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1611577810610-642f8ac05c32?w=400&h=300&fit=crop'
    ],
    people: [
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1522314300028-8d1930f099eb?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1473186578172-c141e6798cf4?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400&h=300&fit=crop'
    ],
    food: [
        'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1570197571499-166b36435e9f?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1630040995437-80b01c5dd52d?w=400&h=300&fit=crop'
    ],
    art: [
        'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1607556671927-78a6605e290b?w=400&h=300&fit=crop'
    ],
    travel: [
        'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1624253321171-1be53e12f5f4?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1498503182468-3b51cbb6cb24?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1665991063977-402ae7450de7?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1594069758873-e79e9075eb7d?w=400&h=300&fit=crop'
    ],
    animals: [
        'https://images.unsplash.com/photo-1474511320723-9a56873867b5?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1519066629447-267fffa62d4b?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1456926631375-92c8ce872def?w=400&h=300&fit=crop'
    ],
    technology: [
        'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1468436139062-f60a71c5c892?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=300&fit=crop'
    ]
};

// Gallery Manager Class
class GalleryManager {
    constructor() {
        this.images = [];
        this.filteredImages = [];
        this.currentFilter = 'all';
        this.currentSort = 'default';
        this.searchTerm = '';
        this.themeManager = new ThemeManager();
        this.uploadedImages = this.loadUploadedImages();
        this.nextUploadId = this.getNextUploadId();
        
        this.itemsPerPage = 12;
        this.currentPage = 1;
        this.displayedImages = [];
        
        this.filterImages = this.filterImages.bind(this);
        this.sortImages = this.sortImages.bind(this);
        this.searchImages = this.searchImages.bind(this);
        this.renderGallery = this.renderGallery.bind(this);
        this.handleFileUpload = this.handleFileUpload.bind(this);
        this.loadMore = this.loadMore.bind(this);
        
        this.init();
    }

    async init() {
        await this.loadImages();
        this.setupEventListeners();
        this.renderGallery();
    }

    loadImages() {
        return new Promise((resolve) => {
            this.showLoadingState();
            
            setTimeout(() => {
                this.images = [];
                this.images.push(...this.uploadedImages);
                
                Object.keys(imageData).forEach(category => {
                    const categoryImages = imageData[category];
                    const categoryUrls = categoryImageUrls[category];
                    
                    categoryImages.forEach((image, index) => {
                        const imageUrl = categoryUrls[index % categoryUrls.length];
                        const imageItem = new ImageItem(
                            image.id,
                            image.title,
                            image.description,
                            category,
                            image.date,
                            image.likes,
                            imageUrl
                        );
                        this.images.push(imageItem);
                    });
                });

                this.loadLikedStatus();
                this.filteredImages = [...this.images];
                this.currentPage = 1;
                this.hideLoadingState();
                resolve(this.images);
            }, 800);
        });
    }

    loadUploadedImages() {
        const stored = localStorage.getItem('uploadedImages');
        if (!stored) return [];
        
        try {
            const parsedImages = JSON.parse(stored);
            return parsedImages.map(img => {
                const imageItem = new ImageItem(
                    img.id,
                    img.title,
                    img.description,
                    img.category,
                    img.date,
                    img.likes,
                    img.imageUrl
                );
                imageItem.isUploaded = true;
                return imageItem;
            });
        } catch (e) {
            console.error('Error loading uploaded images:', e);
            return [];
        }
    }

    getNextUploadId() {
        const allIds = this.uploadedImages.map(img => img.id);
        return allIds.length > 0 ? Math.max(...allIds) + 1 : 1001;
    }

    saveUploadedImages() {
        const uploaded = this.images.filter(img => img.isUploaded);
        const toSave = uploaded.map(img => ({
            id: img.id,
            title: img.title,
            description: img.description,
            category: img.category,
            date: img.date.toISOString(),
            likes: img.likes,
            imageUrl: img.imageUrl
        }));
        localStorage.setItem('uploadedImages', JSON.stringify(toSave));
    }

    async handleFileUpload(event) {
        const files = event.target.files;
        if (!files.length) return;

        this.showLoadingState();

        for (let file of files) {
            if (!file.type.startsWith('image/')) continue;

            try {
                const dataUrl = await this.readFileAsDataURL(file);
                const fileName = file.name.replace(/\.[^/.]+$/, "");
                const newImage = new ImageItem(
                    this.nextUploadId++,
                    fileName || 'Uploaded Image',
                    'User uploaded image',
                    'uploads',
                    new Date().toISOString(),
                    0,
                    dataUrl
                );
                newImage.isUploaded = true;
                
                this.images.unshift(newImage);
                this.uploadedImages.push(newImage);
            } catch (error) {
                console.error('Error uploading file:', error);
                alert(`Failed to upload ${file.name}`);
            }
        }

        this.saveUploadedImages();
        event.target.value = '';
        this.hideLoadingState();
        this.filterImages(this.currentFilter);
        this.showNotification(`Successfully uploaded ${files.length} image(s)!`);
    }

    readFileAsDataURL(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => resolve(e.target.result);
            reader.onerror = (e) => reject(e);
            reader.readAsDataURL(file);
        });
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('show');
        }, 100);

        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    showLoadingState() {
        const gallery = document.getElementById('gallery-container');
        gallery.classList.add('loading');
        gallery.innerHTML = '<div class="loading-spinner"></div>';
    }

    hideLoadingState() {
        const gallery = document.getElementById('gallery-container');
        gallery.classList.remove('loading');
    }

    loadLikedStatus() {
        const likedItems = JSON.parse(localStorage.getItem('galleryLikes') || '{}');
        
        this.images.forEach(image => {
            if (likedItems[image.id]) {
                image.isLiked = true;
                image.likes = likedItems[image.id].likes;
            }
        });
    }

    saveLikedStatus() {
        const likedItems = {};
        
        this.images.forEach(image => {
            if (image.isLiked) {
                likedItems[image.id] = {
                    likes: image.likes,
                    isLiked: image.isLiked
                };
            }
        });
        
        localStorage.setItem('galleryLikes', JSON.stringify(likedItems));
    }

    filterImages(category) {
        this.currentFilter = category;
        
        if (category === 'all') {
            this.filteredImages = [...this.images];
        } else if (category === 'uploads') {
            this.filteredImages = this.images.filter(image => image.isUploaded);
        } else {
            this.filteredImages = this.images.filter(image => image.category === category);
        }
        
        if (this.searchTerm) {
            this.filteredImages = this.filteredImages.filter(image => 
                image.matchesSearch(this.searchTerm)
            );
        }
        
        this.currentPage = 1;
        this.sortImages(this.currentSort);
    }

    sortImages(criteria) {
        this.currentSort = criteria;
        
        switch(criteria) {
            case 'name':
                this.filteredImages.sort((a, b) => a.title.localeCompare(b.title));
                break;
            case 'date':
                this.filteredImages.sort((a, b) => b.date - a.date);
                break;
            case 'likes':
                this.filteredImages.sort((a, b) => b.likes - a.likes);
                break;
            default:
                this.filteredImages.sort((a, b) => a.id - b.id);
        }
        
        this.renderGallery();
    }

    searchImages(term) {
        this.searchTerm = term;
        
        if (!term) {
            this.filterImages(this.currentFilter);
            return;
        }
        
        const searchResults = this.filteredImages.filter(image => 
            image.matchesSearch(term)
        );
        
        this.filteredImages = searchResults;
        this.currentPage = 1;
        this.renderGallery();
    }

    loadMore() {
        this.currentPage++;
        this.renderGallery(true);
        
        setTimeout(() => {
            const gallery = document.getElementById('gallery-container');
            const items = gallery.querySelectorAll('.gallery-item');
            const startIndex = (this.currentPage - 1) * this.itemsPerPage;
            if (items[startIndex]) {
                items[startIndex].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        }, 100);
    }

    debounce(func, delay) {
        let timeoutId;
        
        return function(...args) {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => func.apply(this, args), delay);
        };
    }

    renderGallery(appendMode = false) {
        const galleryContainer = document.getElementById('gallery-container');
        const loadMoreContainer = document.getElementById('load-more-container');
        
        if (this.filteredImages.length === 0) {
            galleryContainer.innerHTML = `
                <div class="no-results">
                    <h3>No images found</h3>
                    <p>Try changing your filters or search terms</p>
                </div>
            `;
            loadMoreContainer.style.display = 'none';
            return;
        }
        
        const totalToShow = this.currentPage * this.itemsPerPage;
        this.displayedImages = this.filteredImages.slice(0, totalToShow);
        
        const hasMore = this.filteredImages.length > this.displayedImages.length;
        loadMoreContainer.style.display = hasMore ? 'flex' : 'none';
        
        const galleryHTML = this.displayedImages.map((image, index) => `
            <div class="gallery-item ${image.isUploaded ? 'uploaded-item' : ''}" data-id="${image.id}" style="animation-delay: ${(index % this.itemsPerPage) * 0.1}s">
                <img src="${image.thumbnailUrl}" alt="${image.title}">
                ${image.isUploaded ? '<span class="upload-badge">📤</span>' : ''}
                <div class="image-overlay">
                    <div class="image-title">${image.title}</div>
                    <div class="image-meta">
                        <span class="category-tag">${image.category}</span>
                        <span>${image.formatDate()}</span>
                    </div>
                    <div class="image-meta">
                        <span>${image.likes} likes</span>
                        <button class="like-btn ${image.isLiked ? 'liked' : ''}" data-id="${image.id}">
                            ${image.isLiked ? '❤️' : '🤍'}
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
        
        if (appendMode) {
            galleryContainer.insertAdjacentHTML('beforeend', galleryHTML);
        } else {
            galleryContainer.innerHTML = galleryHTML;
        }
    }

    showImageModal(imageId) {
        const image = this.images.find(img => img.id === parseInt(imageId));
        if (!image) return;
        
        const modal = document.getElementById('image-modal');
        const modalImage = document.getElementById('modal-image');
        const modalTitle = document.getElementById('modal-title');
        const modalDescription = document.getElementById('modal-description');
        const modalLikes = document.getElementById('modal-likes');
        const modalCategory = document.getElementById('modal-category');
        const modalDate = document.getElementById('modal-date');
        const likeBtn = document.getElementById('like-btn');
        const likeIcon = likeBtn.querySelector('.like-icon');
        const likeText = likeBtn.querySelector('.like-text');
        
        modalImage.src = image.imageUrl.includes('w=400') ? image.imageUrl.replace('w=400&h=300', 'w=800&h=600') : image.imageUrl;
        modalImage.alt = image.title;
        modalTitle.textContent = image.title;
        modalDescription.textContent = image.description;
        modalLikes.textContent = image.likes;
        modalCategory.textContent = image.category;
        modalDate.textContent = image.formatDate();
        
        likeIcon.textContent = image.isLiked ? '❤️' : '🤍';
        likeText.textContent = image.isLiked ? 'Liked' : 'Like';
        likeBtn.className = image.isLiked ? 'like-btn liked' : 'like-btn';
        likeBtn.onclick = () => this.handleLike(image.id);
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    handleLike(imageId) {
        const image = this.images.find(img => img.id === parseInt(imageId));
        if (!image) return;
        
        if (image.isLiked) {
            image.decrementLikes();
        } else {
            image.incrementLikes();
        }
        
        this.saveLikedStatus();
        this.renderGallery();
        
        const modal = document.getElementById('image-modal');
        if (modal.style.display === 'block') {
            this.showImageModal(imageId);
        }
    }

    setupEventListeners() {
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                const category = e.target.id.replace('filter-', '');
                this.filterImages(category);
            });
        });
        
        document.getElementById('file-upload').addEventListener('change', this.handleFileUpload);
        
        document.getElementById('sort-select').addEventListener('change', (e) => {
            this.sortImages(e.target.value);
        });
        
        const debouncedSearch = this.debounce((e) => {
            this.searchImages(e.target.value);
        }, 300);
        
        document.getElementById('search-input').addEventListener('input', debouncedSearch);
        
        document.getElementById('load-more-btn').addEventListener('click', this.loadMore);
        
        document.getElementById('gallery-container').addEventListener('click', (e) => {
            const galleryItem = e.target.closest('.gallery-item');
            if (galleryItem) {
                this.showImageModal(galleryItem.dataset.id);
            }
            
            const likeBtn = e.target.closest('.like-btn');
            if (likeBtn && likeBtn.dataset.id) {
                e.stopPropagation();
                this.handleLike(likeBtn.dataset.id);
            }
        });
        
        document.getElementById('close-modal').addEventListener('click', () => {
            this.closeModal();
        });
        
        document.querySelector('.modal-backdrop').addEventListener('click', () => {
            this.closeModal();
        });
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
            }
        });
    }

    closeModal() {
        const modal = document.getElementById('image-modal');
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Initialize the gallery when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const gallery = new GalleryManager();
    console.log('Smart Gallery initialized with advanced features!');
    console.log('Available categories:', Object.keys(imageData));
});