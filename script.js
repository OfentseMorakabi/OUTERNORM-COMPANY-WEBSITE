JS

// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('nav');

menuToggle.addEventListener('click', () => {
  nav.classList.toggle('active');
});

// Close menu when clicking on a link
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('active');
  });
});

// Project Tracking Dashboard
const projectGrid = document.getElementById('project-grid');
const projectFilter = document.getElementById('project-filter');

// Sample project data
const projects = [
  {
    id: 1,
    title: "Gold Mine Expansion",
    location: "Bokfontein, South Africa",
    status: "active",
    progress: 75,
    image: "https://images.unsplash.com/photo-1581091215347-f40785512b30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    title: "Iron Ore Transportation",
    location: "Perth, Australia",
    status: "active",
    progress: 90,
    image: "https://images.unsplash.com/photo-1594165586697-3fc5adb4c49f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    title: "Copper Extraction",
    location: "Chile",
    status: "completed",
    progress: 100,
    image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    title: "Coal Logistics Network",
    location: "Queensland, Australia",
    status: "onhold",
    progress: 45,
    image: "https://images.unsplash.com/photo-1560421683-2587f1590bc5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    title: "Diamond Mining Operation",
    location: "Botswana",
    status: "active",
    progress: 60,
    image: "https://images.unsplash.com/photo-1581091215347-f40785512b30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    title: "Platinum Refinery",
    location: "North West, South Africa",
    status: "active",
    progress: 30,
    image: "https://images.unsplash.com/photo-1594165586697-3fc5adb4c49f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }
];

// Render projects
function renderProjects(projectsToShow) {
  projectGrid.innerHTML = '';
  
  projectsToShow.forEach(project => {
    const projectCard = document.createElement('div');
    projectCard.className = 'project-card';
    
    let statusClass = '';
    if (project.status === 'active') statusClass = 'status-active';
    else if (project.status === 'completed') statusClass = 'status-completed';
    else if (project.status === 'onhold') statusClass = 'status-onhold';
    
    projectCard.innerHTML = `
      <div class="project-image" style="background-image: url('${project.image}')"></div>
      <div class="project-content">
        <h4>${project.title}</h4>
        <p><i class="fas fa-map-marker-alt"></i> ${project.location}</p>
        <span class="project-status ${statusClass}">${project.status.charAt(0).toUpperCase() + project.status.slice(1)}</span>
        <div class="progress-bar">
          <div class="progress" style="width: ${project.progress}%"></div>
        </div>
        <p>${project.progress}% Complete</p>
      </div>
    `;
    
    projectGrid.appendChild(projectCard);
  });
}

// Filter projects
projectFilter.addEventListener('change', () => {
  const filterValue = projectFilter.value.toLowerCase();
  
  if (filterValue === 'all projects') {
    renderProjects(projects);
  } else {
    const filteredProjects = projects.filter(project => project.status === filterValue);
    renderProjects(filteredProjects);
  }
});

// Initial render
renderProjects(projects);

// Logistics Tracking
const trackBtn = document.getElementById('track-btn');
const trackingId = document.getElementById('tracking-id');
const shipmentInfo = document.getElementById('shipment-info');

// Sample shipment data
const shipments = {
  "SH123456": {
    id: "SH123456",
    status: "in-transit",
    origin: "Johannesburg, South Africa",
    destination: "Rotterdam, Netherlands",
    estimatedDelivery: "2023-07-15",
    currentLocation: "Cape Town Port",
    progress: 65
  },
  "SH789012": {
    id: "SH789012",
    status: "delivered",
    origin: "Perth, Australia",
    destination: "Shanghai, China",
    estimatedDelivery: "2023-06-30",
    currentLocation: "Shanghai Distribution Center",
    progress: 100
  },
  "SH345678": {
    id: "SH345678",
    status: "delayed",
    origin: "Santiago, Chile",
    destination: "Durban, South Africa",
    estimatedDelivery: "2023-07-20",
    currentLocation: "Delay at Santiago Port",
    progress: 40
  }
};

// Tracking functionality
trackBtn.addEventListener('click', () => {
  const id = trackingId.value.trim().toUpperCase();
  
  if (!id) {
    shipmentInfo.innerHTML = '<p class="error">Please enter a tracking ID</p>';
    return;
  }
  
  if (shipments[id]) {
    const shipment = shipments[id];
    let statusClass = '';
    if (shipment.status === 'in-transit') statusClass = 'status-active';
    else if (shipment.status === 'delivered') statusClass = 'status-completed';
    else if (shipment.status === 'delayed') statusClass = 'status-onhold';
    
    shipmentInfo.innerHTML = `
      <div class="shipment-details">
        <h4>Shipment #${shipment.id}</h4>
        <div class="shipment-status ${statusClass}">${shipment.status.replace('-', ' ').toUpperCase()}</div>
        <div class="shipment-info-grid">
          <div class="info-item">
            <strong>Origin:</strong>
            <p>${shipment.origin}</p>
          </div>
          <div class="info-item">
            <strong>Destination:</strong>
            <p>${shipment.destination}</p>
          </div>
          <div class="info-item">
            <strong>Current Location:</strong>
            <p>${shipment.currentLocation}</p>
          </div>
          <div class="info-item">
            <strong>Estimated Delivery:</strong>
            <p>${shipment.estimatedDelivery}</p>
          </div>
        </div>
        <div class="progress-container">
          <div class="progress-label">Progress: ${shipment.progress}%</div>
          <div class="progress-bar">
            <div class="progress" style="width: ${shipment.progress}%"></div>
          </div>
        </div>
      </div>
    `;
  } else {
    shipmentInfo.innerHTML = '<p class="error">Shipment not found. Please check the tracking ID.</p>';
  }
});

// Logistics filter buttons
const filterButtons = document.querySelectorAll('.filter-btn');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    // Remove active class from all buttons
    filterButtons.forEach(btn => btn.classList.remove('active'));
    
    // Add active class to clicked button
    button.classList.add('active');
    
    // In a real implementation, this would filter the displayed shipments
    // For this demo, we'll just show a message
    const filter = button.getAttribute('data-filter');
    if (filter !== 'all') {
      shipmentInfo.innerHTML = `<p>Showing ${filter} shipments. In a real implementation, this would filter the displayed shipments.</p>`;
    } else {
      shipmentInfo.innerHTML = '<p>Showing all shipments. Enter a tracking ID to view details.</p>';
    }
  });
});

// Interactive Maps
const regions = document.querySelectorAll('.region');

regions.forEach(region => {
  region.addEventListener('click', () => {
    // Remove active class from all regions
    regions.forEach(r => r.classList.remove('active'));
    
    // Add active class to clicked region
    region.classList.add('active');
    
    // In a real implementation, this would show details for the selected region
    const regionName = region.getAttribute('data-region');
    // For this demo, we'll just show a message
    console.log(`Selected region: ${regionName}`);
  });
});

// Contact Form Validation
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  // Get form values
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();
  
  // Simple validation
  if (!name || !email || !subject || !message) {
    alert('Please fill in all fields');
    return;
  }
  
  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert('Please enter a valid email address');
    return;
  }
  
  // In a real implementation, this would send the form data to a server
  // For this demo, we'll just show a success message
  alert('Thank you for your message! We will get back to you soon.');
  contactForm.reset();
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 70,
        behavior: 'smooth'
      });
    }
  });
});

// Add progress bars to project cards
document.querySelectorAll('.project-card').forEach(card => {
  const progressValue = card.querySelector('p:last-child').textContent;
  const progressPercent = parseInt(progressValue);
  
  const progressBar = document.createElement('div');
  progressBar.className = 'progress-bar';
  progressBar.innerHTML = `<div class="progress" style="width: ${progressPercent}%"></div>`;
  
  // Insert before the progress text
  const progressText = card.querySelector('p:last-child');
  progressText.parentNode.insertBefore(progressBar, progressText);
});

// Simulate real-time updates (for demonstration purposes)
setInterval(() => {
  // In a real implementation, this would fetch updated data from a server
  console.log('Checking for updates...');
}, 30000); // Check every 30 seconds

// Initialize map placeholders
function initMaps() {
  // In a real implementation, this would initialize actual map libraries
  // like Google Maps or Leaflet
  
  // For the tracking map
  const mapContainer = document.getElementById('map-container');
  if (mapContainer) {
    // Add map initialization code here
    console.log('Initializing tracking map...');
  }
  
  // For the world map
  const worldMap = document.getElementById('world-map');
  if (worldMap) {
    // Add map initialization code here
    console.log('Initializing world map...');
  }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  initMaps();
});

// Add scroll event for header styling
window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  if (window.scrollY > 100) {
    header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
    header.style.background = 'rgba(255, 255, 255, 0.95)';
  } else {
    header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    header.style.background = 'white';
  }
});

