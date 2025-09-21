// DealDeck Complete Application Interactive Features
document.addEventListener('DOMContentLoaded', function() {

    // Get current page name for specific functionality
    const currentPage = window.location.pathname.split('/').pop().replace('.html', '') || 'dashboard';
    
    // Animate KPI cards on load
    const kpiCards = document.querySelectorAll('.kpi-card');
    kpiCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });

    // Animate chart cards on load
    const chartCards = document.querySelectorAll('.chart-card');
    chartCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateX(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateX(0)';
        }, 300 + index * 150);
    });

    // Add hover effects to navigation items
    const navItems = document.querySelectorAll('.nav-section li');
    navItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(5px)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });

    // Add click functionality to country markers
    const countryMarkers = document.querySelectorAll('.country-marker');
    countryMarkers.forEach(marker => {
        marker.addEventListener('click', function() {
            const country = this.querySelector('.country-name').textContent;
            const value = this.querySelector('.country-value').textContent;
            
            // Create a temporary tooltip
            const tooltip = document.createElement('div');
            tooltip.style.cssText = `
                position: absolute;
                background: rgba(0, 0, 0, 0.8);
                color: white;
                padding: 8px 12px;
                border-radius: 6px;
                font-size: 12px;
                z-index: 1000;
                pointer-events: none;
            `;
            tooltip.textContent = `${country}: ${value} customers`;
            
            document.body.appendChild(tooltip);
            
            // Position tooltip
            const rect = this.getBoundingClientRect();
            tooltip.style.left = rect.left + rect.width / 2 - tooltip.offsetWidth / 2 + 'px';
            tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
            
            // Remove tooltip after 2 seconds
            setTimeout(() => {
                if (tooltip.parentNode) {
                    tooltip.parentNode.removeChild(tooltip);
                }
            }, 2000);
        });
    });

    // Add pulsing animation to notification icon
    const notificationIcon = document.querySelector('.notification-icon');
    if (notificationIcon) {
        setInterval(() => {
            notificationIcon.style.transform = 'scale(1.1)';
            setTimeout(() => {
                notificationIcon.style.transform = 'scale(1)';
            }, 200);
        }, 3000);
    }

    // Add search functionality
    const searchIcon = document.querySelector('.search-icon');
    if (searchIcon) {
        searchIcon.addEventListener('click', function() {
            // Create search input
            const searchInput = document.createElement('input');
            searchInput.type = 'text';
            searchInput.placeholder = 'Search...';
            searchInput.style.cssText = `
                position: absolute;
                top: 50%;
                right: 60px;
                transform: translateY(-50%);
                padding: 8px 12px;
                border: 1px solid #ddd;
                border-radius: 20px;
                width: 200px;
                z-index: 1000;
            `;
            
            document.body.appendChild(searchInput);
            searchInput.focus();
            
            // Remove search input when clicking outside
            searchInput.addEventListener('blur', function() {
                setTimeout(() => {
                    if (searchInput.parentNode) {
                        searchInput.parentNode.removeChild(searchInput);
                    }
                }, 100);
            });
        });
    }

    // Add smooth scrolling for any internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add loading animation for charts
    const charts = document.querySelectorAll('.bar-chart, .donut-chart-container, .globe-container');
    charts.forEach((chart, index) => {
        chart.style.opacity = '0.3';
        
        setTimeout(() => {
            chart.style.transition = 'opacity 0.5s ease';
            chart.style.opacity = '1';
        }, 500 + index * 200);
    });

    // Add interactive hover effects to product items
    const productItems = document.querySelectorAll('.product-item');
    productItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(5px)';
            this.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
            this.style.boxShadow = 'none';
        });
    });

    // Add click functionality to upgrade button
    const upgradeBtn = document.querySelector('.upgrade-btn');
    if (upgradeBtn) {
        upgradeBtn.addEventListener('click', function() {
            // Create upgrade modal
            const modal = document.createElement('div');
            modal.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.5);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 2000;
            `;
            
            const modalContent = document.createElement('div');
            modalContent.style.cssText = `
                background: white;
                padding: 30px;
                border-radius: 12px;
                text-align: center;
                max-width: 400px;
                width: 90%;
            `;
            
            modalContent.innerHTML = `
                <h3>Upgrade to Pro</h3>
                <p>Get access to premium features and analytics</p>
                <div style="margin: 20px 0;">
                    <strong>$30/month</strong>
                </div>
                <button id="confirm-upgrade" style="background: #667eea; color: white; border: none; padding: 12px 24px; border-radius: 6px; margin-right: 10px;">Upgrade Now</button>
                <button id="cancel-upgrade" style="background: #ccc; color: #333; border: none; padding: 12px 24px; border-radius: 6px;">Cancel</button>
            `;
            
            modal.appendChild(modalContent);
            document.body.appendChild(modal);
            
            // Handle modal buttons
            document.getElementById('confirm-upgrade').addEventListener('click', function() {
                alert('Upgrade successful! Welcome to DealDeck Pro.');
                document.body.removeChild(modal);
            });
            
            document.getElementById('cancel-upgrade').addEventListener('click', function() {
                document.body.removeChild(modal);
            });
            
            // Close modal when clicking outside
            modal.addEventListener('click', function(e) {
                if (e.target === modal) {
                    document.body.removeChild(modal);
                }
            });
        });
    }

    // Add real-time clock update
    function updateTime() {
        const now = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        const dateString = now.toLocaleDateString('en-US', options);
        
        const dateElement = document.querySelector('.date');
        if (dateElement) {
            dateElement.textContent = dateString;
        }
    }
    
    // Update time every minute
    updateTime();
    setInterval(updateTime, 60000);

    // Add smooth transitions to all interactive elements
    const interactiveElements = document.querySelectorAll('button, .kpi-card, .chart-card, .product-item');
    interactiveElements.forEach(element => {
        element.style.transition = 'all 0.3s ease';
    });

    // Page-specific button functionality
    addPageSpecificFunctionality();

    console.log(`DealDeck ${currentPage.charAt(0).toUpperCase() + currentPage.slice(1)} loaded successfully!`);
});

// Page-specific functionality
function addPageSpecificFunctionality() {
    const currentPage = window.location.pathname.split('/').pop().replace('.html', '') || 'dashboard';

    switch(currentPage) {
        case 'report':
            addReportFunctionality();
            break;
        case 'products':
            addProductsFunctionality();
            break;
        case 'consumer':
            addConsumerFunctionality();
            break;
        case 'transactions':
            addTransactionsFunctionality();
            break;
        case 'invoices':
            addInvoicesFunctionality();
            break;
        case 'settings':
            addSettingsFunctionality();
            break;
        case 'feedback':
            addFeedbackFunctionality();
            break;
        case 'help':
            addHelpFunctionality();
            break;
        default:
            addDashboardFunctionality();
    }
}

// Dashboard specific functionality
function addDashboardFunctionality() {
    // Add click functionality to KPI cards
    const kpiCards = document.querySelectorAll('.kpi-card');
    kpiCards.forEach(card => {
        card.addEventListener('click', function() {
            const title = this.querySelector('h3').textContent;
            const value = this.querySelector('.kpi-value').textContent;
            showNotification(`Viewing ${title}: ${value}`, 'info');
        });
    });
}

// Report specific functionality
function addReportFunctionality() {
    // Export buttons functionality
    const exportBtns = document.querySelectorAll('.export-btn, .btn-secondary');
    exportBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const btnText = this.textContent.toLowerCase();
            if (btnText.includes('export') || btnText.includes('pdf') || btnText.includes('csv')) {
                showNotification('Export started! Your file will be downloaded shortly.', 'success');
            }
        });
    });

    // Filter functionality
    const filterSelects = document.querySelectorAll('.filter-select');
    filterSelects.forEach(select => {
        select.addEventListener('change', function() {
            showNotification(`Filter applied: ${this.value}`, 'info');
        });
    });
}

// Products specific functionality
function addProductsFunctionality() {
    // Add New Product button
    const addProductBtn = document.querySelector('.btn-primary');
    if (addProductBtn && addProductBtn.textContent.includes('Add New Product')) {
        addProductBtn.addEventListener('click', function() {
            showModal('Add New Product', `
                <div style="padding: 20px;">
                    <div style="margin-bottom: 15px;">
                        <label style="display: block; margin-bottom: 5px;">Product Name:</label>
                        <input type="text" placeholder="Enter product name" style="width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 4px;">
                    </div>
                    <div style="margin-bottom: 15px;">
                        <label style="display: block; margin-bottom: 5px;">Category:</label>
                        <select style="width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 4px;">
                            <option>Electronics</option>
                            <option>Games</option>
                            <option>Furniture</option>
                            <option>Other</option>
                        </select>
                    </div>
                    <div style="margin-bottom: 15px;">
                        <label style="display: block; margin-bottom: 5px;">Price:</label>
                        <input type="number" placeholder="0.00" style="width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 4px;">
                    </div>
                    <div style="text-align: right;">
                        <button onclick="closeModal()" style="background: #ccc; color: #333; border: none; padding: 10px 20px; border-radius: 4px; margin-right: 10px;">Cancel</button>
                        <button style="background: #667eea; color: white; border: none; padding: 10px 20px; border-radius: 4px;">Add Product</button>
                    </div>
                </div>
            `);
        });
    }

    // Import Products button
    const importBtn = document.querySelectorAll('.btn-secondary')[0];
    if (importBtn && importBtn.textContent.includes('Import')) {
        importBtn.addEventListener('click', function() {
            showNotification('Import functionality coming soon!', 'info');
        });
    }

    // Product card actions
    const editBtns = document.querySelectorAll('.btn-edit');
    const deleteBtns = document.querySelectorAll('.btn-delete');

    editBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            showNotification('Edit product functionality activated', 'info');
        });
    });

    deleteBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (confirm('Are you sure you want to delete this product?')) {
                showNotification('Product deleted successfully', 'success');
            }
        });
    });
}

// Consumer specific functionality
function addConsumerFunctionality() {
    // View customer buttons
    const viewBtns = document.querySelectorAll('.btn-view');
    viewBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            showModal('Customer Details', `
                <div style="padding: 20px;">
                    <div style="text-align: center; margin-bottom: 20px;">
                        <img src="https://via.placeholder.com/80" alt="Customer" style="border-radius: 50%; margin-bottom: 10px;">
                        <h3>Customer Information</h3>
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                        <div>
                            <label style="display: block; margin-bottom: 5px; font-weight: bold;">Name:</label>
                            <p>John Smith</p>
                        </div>
                        <div>
                            <label style="display: block; margin-bottom: 5px; font-weight: bold;">Email:</label>
                            <p>john.smith@email.com</p>
                        </div>
                        <div>
                            <label style="display: block; margin-bottom: 5px; font-weight: bold;">Total Orders:</label>
                            <p>47</p>
                        </div>
                        <div>
                            <label style="display: block; margin-bottom: 5px; font-weight: bold;">Total Spent:</label>
                            <p>$12,847</p>
                        </div>
                    </div>
                    <div style="text-align: right; margin-top: 20px;">
                        <button onclick="closeModal()" style="background: #ccc; color: #333; border: none; padding: 10px 20px; border-radius: 4px;">Close</button>
                    </div>
                </div>
            `);
        });
    });
}

// Transactions specific functionality
function addTransactionsFunctionality() {
    // View transaction buttons
    const viewBtns = document.querySelectorAll('.btn-view');
    viewBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            showModal('Transaction Details', `
                <div style="padding: 20px;">
                    <h3>Transaction #TXN-2023-15432</h3>
                    <div style="background: #f8f9fa; padding: 15px; border-radius: 8px; margin: 15px 0;">
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                            <div>
                                <label style="display: block; margin-bottom: 5px; font-weight: bold;">Customer:</label>
                                <p>John Smith</p>
                            </div>
                            <div>
                                <label style="display: block; margin-bottom: 5px; font-weight: bold;">Amount:</label>
                                <p>$599.98</p>
                            </div>
                            <div>
                                <label style="display: block; margin-bottom: 5px; font-weight: bold;">Method:</label>
                                <p>Credit Card</p>
                            </div>
                            <div>
                                <label style="display: block; margin-bottom: 5px; font-weight: bold;">Date:</label>
                                <p>2023-12-15 14:32</p>
                            </div>
                        </div>
                    </div>
                    <div style="text-align: right;">
                        <button onclick="closeModal()" style="background: #ccc; color: #333; border: none; padding: 10px 20px; border-radius: 4px;">Close</button>
                    </div>
                </div>
            `);
        });
    });

    // Refund buttons
    const refundBtns = document.querySelectorAll('.btn-refund');
    refundBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            showModal('Process Refund', `
                <div style="padding: 20px;">
                    <h3>Refund Transaction</h3>
                    <p>Are you sure you want to refund $599.98 to John Smith?</p>
                    <div style="margin: 20px 0;">
                        <label style="display: block; margin-bottom: 5px;">Refund Reason:</label>
                        <select style="width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 4px;">
                            <option>Customer Request</option>
                            <option>Product Issue</option>
                            <option>Processing Error</option>
                            <option>Other</option>
                        </select>
                    </div>
                    <div style="text-align: right;">
                        <button onclick="closeModal()" style="background: #ccc; color: #333; border: none; padding: 10px 20px; border-radius: 4px; margin-right: 10px;">Cancel</button>
                        <button style="background: #dc3545; color: white; border: none; padding: 10px 20px; border-radius: 4px;">Process Refund</button>
                    </div>
                </div>
            `);
        });
    });
}

// Invoices specific functionality
function addInvoicesFunctionality() {
    // Create Invoice button
    const createInvoiceBtn = document.querySelector('.btn-primary');
    if (createInvoiceBtn && createInvoiceBtn.textContent.includes('Create Invoice')) {
        createInvoiceBtn.addEventListener('click', function() {
            showModal('Create New Invoice', `
                <div style="padding: 20px;">
                    <div style="margin-bottom: 15px;">
                        <label style="display: block; margin-bottom: 5px;">Customer:</label>
                        <select style="width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 4px;">
                            <option>Select Customer</option>
                            <option>John Smith</option>
                            <option>Sarah Johnson</option>
                            <option>Mike Davis</option>
                        </select>
                    </div>
                    <div style="margin-bottom: 15px;">
                        <label style="display: block; margin-bottom: 5px;">Invoice Type:</label>
                        <select style="width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 4px;">
                            <option>One-time</option>
                            <option>Subscription</option>
                            <option>Recurring</option>
                        </select>
                    </div>
                    <div style="margin-bottom: 15px;">
                        <label style="display: block; margin-bottom: 5px;">Amount:</label>
                        <input type="number" placeholder="0.00" style="width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 4px;">
                    </div>
                    <div style="text-align: right;">
                        <button onclick="closeModal()" style="background: #ccc; color: #333; border: none; padding: 10px 20px; border-radius: 4px; margin-right: 10px;">Cancel</button>
                        <button style="background: #667eea; color: white; border: none; padding: 10px 20px; border-radius: 4px;">Create Invoice</button>
                    </div>
                </div>
            `);
        });
    }

    // Invoice action buttons
    const viewBtns = document.querySelectorAll('.btn-view');
    const downloadBtns = document.querySelectorAll('.btn-download');
    const emailBtns = document.querySelectorAll('.btn-email');
    const reminderBtns = document.querySelectorAll('.btn-send-reminder');

    viewBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            showNotification('Opening invoice details...', 'info');
        });
    });

    downloadBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            showNotification('Invoice PDF downloaded successfully', 'success');
        });
    });

    emailBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            showNotification('Invoice sent via email', 'success');
        });
    });

    reminderBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            showNotification('Payment reminder sent', 'success');
        });
    });
}

// Settings specific functionality
function addSettingsFunctionality() {
    // Save Changes button
    const saveBtn = document.querySelector('.btn-primary');
    if (saveBtn && saveBtn.textContent.includes('Save Changes')) {
        saveBtn.addEventListener('click', function() {
            showNotification('Settings saved successfully!', 'success');
        });
    }

    // Reset button
    const resetBtn = document.querySelector('.btn-secondary');
    if (resetBtn && resetBtn.textContent.includes('Reset')) {
        resetBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to reset all settings to default?')) {
                showNotification('Settings reset to default', 'info');
            }
        });
    }

    // Settings tabs
    const tabs = document.querySelectorAll('.settings-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            tabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            this.classList.add('active');

            // Hide all tab contents
            const tabContents = document.querySelectorAll('.settings-content');
            tabContents.forEach(content => content.classList.remove('active'));

            // Show corresponding tab content
            const targetTab = this.getAttribute('data-tab');
            const targetContent = document.getElementById(targetTab);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
}

// Feedback specific functionality
function addFeedbackFunctionality() {
    // Submit feedback buttons
    const submitBtns = document.querySelectorAll('.btn-primary');
    submitBtns.forEach(btn => {
        if (btn.textContent.includes('Submit')) {
            btn.addEventListener('click', function() {
                showNotification('Feedback submitted successfully! Thank you for your input.', 'success');
            });
        }
    });

    // Review buttons
    const reviewBtns = document.querySelectorAll('.btn-secondary');
    reviewBtns.forEach(btn => {
        if (btn.textContent.includes('Mark as Reviewed')) {
            btn.addEventListener('click', function() {
                showNotification('Feedback marked as reviewed', 'success');
                this.style.display = 'none';
            });
        }
    });

    // Reply buttons
    const replyBtns = document.querySelectorAll('.btn-secondary');
    replyBtns.forEach(btn => {
        if (btn.textContent.includes('Reply')) {
            btn.addEventListener('click', function() {
                showModal('Reply to Feedback', `
                    <div style="padding: 20px;">
                        <div style="margin-bottom: 15px;">
                            <label style="display: block; margin-bottom: 5px;">Your Reply:</label>
                            <textarea rows="4" placeholder="Type your response..." style="width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 4px;"></textarea>
                        </div>
                        <div style="text-align: right;">
                            <button onclick="closeModal()" style="background: #ccc; color: #333; border: none; padding: 10px 20px; border-radius: 4px; margin-right: 10px;">Cancel</button>
                            <button style="background: #667eea; color: white; border: none; padding: 10px 20px; border-radius: 4px;">Send Reply</button>
                        </div>
                    </div>
                `);
            });
        }
    });
}

// Help specific functionality
function addHelpFunctionality() {
    // Help action buttons
    const helpBtns = document.querySelectorAll('.btn-primary, .btn-secondary');
    helpBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const btnText = this.textContent.toLowerCase();
            if (btnText.includes('email') || btnText.includes('chat') || btnText.includes('call')) {
                showNotification('Support request initiated. Our team will contact you shortly.', 'success');
            } else if (btnText.includes('browse') || btnText.includes('watch') || btnText.includes('join')) {
                showNotification('Opening ' + btnText + '...', 'info');
            }
        });
    });

    // FAQ functionality
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const answer = this.nextElementSibling;
            const icon = this.querySelector('i');

            if (answer.style.display === 'block') {
                answer.style.display = 'none';
                icon.className = 'fas fa-chevron-down';
            } else {
                answer.style.display = 'block';
                icon.className = 'fas fa-chevron-up';
            }
        });
    });
}

// Utility functions
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification-toast');
    existingNotifications.forEach(notification => notification.remove());

    const notification = document.createElement('div');
    notification.className = 'notification-toast';
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : type === 'error' ? '#dc3545' : '#17a2b8'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 3000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        font-size: 14px;
    `;

    notification.textContent = message;
    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    // Auto remove after 4 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

function showModal(title, content) {
    // Remove existing modals
    const existingModals = document.querySelectorAll('.custom-modal');
    existingModals.forEach(modal => modal.remove());

    const modal = document.createElement('div');
    modal.className = 'custom-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
    `;

    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: white;
        border-radius: 12px;
        max-width: 500px;
        width: 90%;
        max-height: 80vh;
        overflow-y: auto;
    `;

    modalContent.innerHTML = `
        <div style="padding: 20px; border-bottom: 1px solid #eee;">
            <h3 style="margin: 0; color: #333;">${title}</h3>
        </div>
        <div>
            ${content}
        </div>
    `;

    modal.appendChild(modalContent);
    document.body.appendChild(modal);

    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
}

function closeModal() {
    const modals = document.querySelectorAll('.custom-modal');
    modals.forEach(modal => modal.remove());
}

// Make functions globally available
window.showNotification = showNotification;
window.showModal = showModal;
window.closeModal = closeModal;
