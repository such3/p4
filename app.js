// Application Data from the provided JSON
const presentationData = {
  problemFacts: {
    unemploymentRate: 70,
    skillGaps: 45,
    accessibleSpaces: 33,
    socialStigma: 62,
    totalPWDPopulation: "2.68 crore",
    workingAgePWDs: "1.34 crore"
  },
  challengesBreakdown: {
    labels: ["Limited Job Opportunities", "Social Stigma & Hesitation", "Skill Gap & Training", "Daily Accessibility Issues"],
    data: [35, 25, 20, 20],
    colors: ["#1FB8CD", "#FFC185", "#B4413C", "#ECEBD5"]
  },
  employmentProjections: {
    current: 12,
    year1: 25,
    year2: 40,
    year3: 55,
    targetUsers: {
      phase1: "10,000",
      phase2: "1,00,000",
      phase3: "10,00,000"
    }
  },
  businessModel: {
    revenueStreams: {
      labels: ["Company Subscriptions", "CSR Partnerships", "Helper Commissions", "Government Contracts"],
      data: [40, 30, 15, 15]
    }
  }
};

// Chart colors using design system
const chartColors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325', '#944454', '#13343B'];

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  initializeCharts();
  initializeScrollAnimations();
  initializeCounterAnimations();
});

// Chart Initialization
function initializeCharts() {
  const defaultChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false // We'll use custom legends for better presentation
      },
      tooltip: {
        backgroundColor: '#ffffff',
        titleColor: '#1f2937',
        bodyColor: '#6b7280',
        borderColor: '#e5e7eb',
        borderWidth: 1,
        cornerRadius: 8,
        padding: 16,
        titleFont: {
          size: 16,
          weight: 'bold'
        },
        bodyFont: {
          size: 14
        },
        displayColors: true,
        usePointStyle: true
      }
    },
    animation: {
      duration: 2000,
      easing: 'easeOutCubic',
      delay: 500
    }
  };

  // Challenges Pie Chart
  const challengesCtx = document.getElementById('challengesChart');
  if (challengesCtx) {
    new Chart(challengesCtx, {
      type: 'pie',
      data: {
        labels: presentationData.challengesBreakdown.labels,
        datasets: [{
          label: 'Challenge Distribution',
          data: presentationData.challengesBreakdown.data,
          backgroundColor: presentationData.challengesBreakdown.colors,
          borderColor: '#ffffff',
          borderWidth: 4,
          hoverBorderWidth: 6,
          hoverOffset: 12
        }]
      },
      options: {
        ...defaultChartOptions,
        plugins: {
          ...defaultChartOptions.plugins,
          tooltip: {
            ...defaultChartOptions.plugins.tooltip,
            callbacks: {
              label: function(context) {
                return `${context.label}: ${context.parsed}%`;
              },
              afterLabel: function(context) {
                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                const percentage = ((context.parsed / total) * 100).toFixed(1);
                return `Share: ${percentage}%`;
              }
            }
          }
        }
      }
    });
  }

  // Employment Projections Bar Chart
  const employmentCtx = document.getElementById('employmentChart');
  if (employmentCtx) {
    new Chart(employmentCtx, {
      type: 'bar',
      data: {
        labels: ['Current Rate', 'Year 1 Target', 'Year 2 Target', 'Year 3 Target'],
        datasets: [{
          label: 'Employment Rate (%)',
          data: [
            presentationData.employmentProjections.current,
            presentationData.employmentProjections.year1,
            presentationData.employmentProjections.year2,
            presentationData.employmentProjections.year3
          ],
          backgroundColor: [
            'rgba(31, 184, 205, 0.8)',
            'rgba(255, 193, 133, 0.8)',
            'rgba(180, 65, 60, 0.8)',
            'rgba(236, 235, 213, 0.8)'
          ],
          borderColor: [
            '#1FB8CD',
            '#FFC185',
            '#B4413C',
            '#ECEBD5'
          ],
          borderWidth: 2,
          borderRadius: 8,
          borderSkipped: false,
          barThickness: 80,
          maxBarThickness: 100
        }]
      },
      options: {
        ...defaultChartOptions,
        scales: {
          y: {
            beginAtZero: true,
            max: 60,
            grid: {
              color: 'rgba(0, 0, 0, 0.1)',
              lineWidth: 1
            },
            ticks: {
              color: '#6b7280',
              font: {
                size: 14,
                weight: '500'
              },
              callback: function(value) {
                return value + '%';
              }
            },
            title: {
              display: true,
              text: 'Employment Rate (%)',
              color: '#374151',
              font: {
                size: 16,
                weight: 'bold'
              }
            }
          },
          x: {
            grid: {
              display: false
            },
            ticks: {
              color: '#6b7280',
              font: {
                size: 14,
                weight: '500'
              },
              maxRotation: 0
            }
          }
        },
        plugins: {
          ...defaultChartOptions.plugins,
          tooltip: {
            ...defaultChartOptions.plugins.tooltip,
            callbacks: {
              label: function(context) {
                return `Employment Rate: ${context.parsed.y}%`;
              },
              afterLabel: function(context) {
                if (context.dataIndex === 0) {
                  return 'Current baseline rate among PWDs';
                } else {
                  return `Target for ${context.label.toLowerCase()}`;
                }
              }
            }
          }
        }
      }
    });
  }
}

// Scroll-based animations
function initializeScrollAnimations() {
  const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-fade-in');
        
        // Trigger counter animations for stat elements
        const statNumbers = entry.target.querySelectorAll('.fact-number, .gov-number, .final-number');
        statNumbers.forEach(statNumber => {
          animateCounter(statNumber);
        });

        // Trigger revenue bar animations
        const revenueBars = entry.target.querySelectorAll('.revenue-bar');
        revenueBars.forEach((bar, index) => {
          setTimeout(() => {
            bar.style.transform = 'scaleX(1)';
          }, index * 200);
        });
      }
    });
  }, observerOptions);

  // Observe all slides and animated elements
  const slides = document.querySelectorAll('.slide');
  const animatedElements = document.querySelectorAll('.fact-card, .solution-item, .gov-stat-card, .roadmap-phase');
  
  slides.forEach(slide => observer.observe(slide));
  animatedElements.forEach(element => observer.observe(element));
}

// Counter animation for numbers
function animateCounter(element) {
  if (element.hasAttribute('data-animated')) {
    return; // Already animated
  }
  
  element.setAttribute('data-animated', 'true');
  const text = element.textContent;
  const hasPercentage = text.includes('%');
  const hasCrore = text.includes('crore');
  const hasRupee = text.includes('₹');
  
  // Extract numeric value
  let targetValue;
  let suffix = '';
  let prefix = '';
  
  if (hasRupee) {
    prefix = '₹';
    const match = text.match(/₹([\d,]+)/);
    targetValue = match ? parseInt(match[1].replace(/,/g, '')) : 0;
    if (text.includes('crore')) {
      suffix = ' crore';
    }
  } else if (hasCrore) {
    const match = text.match(/([\d.]+)\s*crore/);
    targetValue = match ? parseFloat(match[1]) : 0;
    suffix = ' crore';
  } else if (hasPercentage) {
    targetValue = parseInt(text);
    suffix = '%';
  } else if (text.includes('in')) {
    // Handle "1 in 3" case
    element.textContent = text; // Don't animate this
    return;
  } else {
    targetValue = parseInt(text);
  }

  if (isNaN(targetValue)) {
    return;
  }

  // Animation parameters
  const duration = 2000;
  const steps = 60;
  const increment = targetValue / steps;
  const stepDuration = duration / steps;
  
  let currentValue = 0;
  let step = 0;

  const timer = setInterval(() => {
    step++;
    currentValue += increment;
    
    if (step >= steps) {
      currentValue = targetValue;
      clearInterval(timer);
    }
    
    // Format the display value
    let displayValue;
    if (hasCrore) {
      displayValue = currentValue.toFixed(1);
    } else if (hasRupee && targetValue >= 1000) {
      displayValue = Math.round(currentValue).toLocaleString('en-IN');
    } else {
      displayValue = Math.round(currentValue);
    }
    
    element.textContent = `${prefix}${displayValue}${suffix}`;
  }, stepDuration);
}

// Add CSS animations via JavaScript
function addAnimationStyles() {
  const style = document.createElement('style');
  style.textContent = `
    .animate-fade-in {
      animation: fadeInUp 1s ease-out forwards;
    }
    
    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    .fact-card, .solution-item, .gov-stat-card, .roadmap-phase {
      opacity: 0;
      transform: translateY(30px);
      transition: all 0.6s ease-out;
    }
    
    .fact-card.animate-fade-in, 
    .solution-item.animate-fade-in, 
    .gov-stat-card.animate-fade-in, 
    .roadmap-phase.animate-fade-in {
      opacity: 1;
      transform: translateY(0);
    }
    
    .revenue-bar {
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 1s ease-out;
    }
    
    /* Hover effects for interactive elements */
    .fact-card:hover, .solution-item:hover, .gov-stat-card:hover {
      transform: translateY(-8px) scale(1.02);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
    }
    
    /* Pulse animation for key statistics */
    .key-stat .stat-number, .final-number {
      animation: pulse 3s ease-in-out infinite;
    }
    
    @keyframes pulse {
      0%, 100% {
        transform: scale(1);
      }
      50% {
        transform: scale(1.05);
      }
    }
    
    /* Slide entrance animations */
    .slide {
      opacity: 0;
      animation: slideIn 1s ease-out forwards;
    }
    
    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateY(50px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    
    /* Stagger animation delays for slide elements */
    .slide:nth-child(1) { animation-delay: 0s; }
    .slide:nth-child(2) { animation-delay: 0.2s; }
    .slide:nth-child(3) { animation-delay: 0.4s; }
    .slide:nth-child(4) { animation-delay: 0.6s; }
    .slide:nth-child(5) { animation-delay: 0.8s; }
    .slide:nth-child(6) { animation-delay: 1s; }
    .slide:nth-child(7) { animation-delay: 1.2s; }
  `;
  document.head.appendChild(style);
}

// Initialize presentation features
function initializePresentationFeatures() {
  // Add smooth scrolling behavior
  document.documentElement.style.scrollBehavior = 'smooth';
  
  // Add keyboard navigation for presentation
  document.addEventListener('keydown', (event) => {
    const slides = Array.from(document.querySelectorAll('.slide'));
    const currentSlideIndex = slides.findIndex(slide => {
      const rect = slide.getBoundingClientRect();
      return rect.top >= -100 && rect.top <= 100;
    });
    
    switch(event.key) {
      case 'ArrowDown':
      case 'PageDown':
      case ' ':
        event.preventDefault();
        if (currentSlideIndex < slides.length - 1) {
          slides[currentSlideIndex + 1].scrollIntoView({ behavior: 'smooth' });
        }
        break;
        
      case 'ArrowUp':
      case 'PageUp':
        event.preventDefault();
        if (currentSlideIndex > 0) {
          slides[currentSlideIndex - 1].scrollIntoView({ behavior: 'smooth' });
        }
        break;
        
      case 'Home':
        event.preventDefault();
        slides[0].scrollIntoView({ behavior: 'smooth' });
        break;
        
      case 'End':
        event.preventDefault();
        slides[slides.length - 1].scrollIntoView({ behavior: 'smooth' });
        break;
    }
  });

  // Add fullscreen support for presentation mode
  document.addEventListener('keydown', (event) => {
    if (event.key === 'F11' || (event.key === 'f' && event.ctrlKey)) {
      event.preventDefault();
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
      } else {
        document.exitFullscreen();
      }
    }
  });
}

// Progress indicator
function createProgressIndicator() {
  const progressBar = document.createElement('div');
  progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 0%;
    height: 4px;
    background: linear-gradient(90deg, #1FB8CD, #FFC185);
    z-index: 9999;
    transition: width 0.3s ease;
  `;
  document.body.appendChild(progressBar);

  // Update progress on scroll
  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset;
    const docHeight = document.body.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    progressBar.style.width = scrollPercent + '%';
  });
}

// Data highlighting on scroll
function initializeDataHighlighting() {
  const dataElements = document.querySelectorAll('.fact-number, .gov-number, .solution-metric');
  
  const highlightObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.color = '#1FB8CD';
        entry.target.style.textShadow = '0 0 10px rgba(31, 184, 205, 0.3)';
        entry.target.style.transform = 'scale(1.1)';
        entry.target.style.transition = 'all 0.3s ease';
        
        setTimeout(() => {
          entry.target.style.transform = 'scale(1)';
        }, 300);
      }
    });
  }, { threshold: 0.8 });

  dataElements.forEach(element => {
    highlightObserver.observe(element);
  });
}

// Error handling for charts
window.addEventListener('error', function(event) {
  if (event.target && event.target.tagName === 'CANVAS') {
    console.warn('Chart rendering error. Displaying fallback message.');
    const canvas = event.target;
    const container = canvas.closest('.chart-container');
    if (container) {
      container.innerHTML = `
        <div style="display: flex; align-items: center; justify-content: center; height: 300px; background: #f9fafb; border-radius: 8px; color: #6b7280; font-size: 16px;">
          <div style="text-align: center;">
            <div style="font-size: 48px; margin-bottom: 16px;">📊</div>
            <div>Chart data visualization</div>
            <div style="font-size: 14px; margin-top: 8px;">Chart rendering temporarily unavailable</div>
          </div>
        </div>
      `;
    }
  }
});

// Initialize all features when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  addAnimationStyles();
  initializePresentationFeatures();
  createProgressIndicator();
  initializeDataHighlighting();
  
  // Add a subtle fade-in effect to the entire presentation
  setTimeout(() => {
    document.body.style.opacity = '1';
  }, 100);
});

// Set initial body opacity for fade-in effect
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.5s ease';

// Export functions for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    presentationData,
    animateCounter,
    initializeCharts
  };
}