const StartNav = () => {
    return(
        <div className="sidenav-menu show">
            <a href="index.html" className="logo">
                <span className="logo-light">
                    <span className="logo-lg"><img src="assets/images/logo.png" alt="logo"/></span>
                    <span className="logo-sm text-center"><img src="assets/images/logo-sm.png" alt="small logo"/></span>
                </span>

                <span className="logo-dark">
                    <span className="logo-lg"><img src="assets/images/logo-dark.png" alt="dark logo"/></span>
                    <span className="logo-sm text-center"><img src="assets/images/logo-sm.png" alt="small logo"/></span>
                </span>
            </a>

            <button className="button-sm-hover">
                <i className="ti ti-circle align-middle"></i>
            </button>

            <button className="button-close-fullsidebar">
                <i className="ti ti-x align-middle"></i>
            </button>

            <div data-simplebar="init" className=""><div className="simplebar-wrapper active" style={{margin:"0px"}}><div className="simplebar-height-auto-observer-wrapper"><div className="simplebar-height-auto-observer"></div></div><div className="simplebar-mask show"><div className="simplebar-offset" style={{right:"0px",bottom:"0px"}}><div className="simplebar-content-wrapper active" tabIndex={0} role="region" aria-label="scrollable content" style={{height:"100%", overflow:"hidden"}}><div className="simplebar-content show" style={{padding:"0px"}}>

                <ul className="side-nav">

                    <li className="side-nav-item active">
                        <a href="index.html" className="side-nav-link active">
                            <span className="menu-icon"><i className="ti ti-dashboard"></i></span>
                            <span className="menu-text"> Dashboard </span>
                            <span className="badge bg-success rounded-pill">5</span>
                        </a>
                    </li>

                    <li className="side-nav-title mt-2">Apps &amp; Pages</li>

                    <li className="side-nav-item">
                        <a href="apps-chat.html" className="side-nav-link">
                            <span className="menu-icon"><i className="ti ti-message-filled"></i></span>
                            <span className="menu-text"> Chat </span>
                        </a>
                    </li>

                    <li className="side-nav-item">
                        <a href="apps-calendar.html" className="side-nav-link">
                            <span className="menu-icon"><i className="ti ti-calendar-filled"></i></span>
                            <span className="menu-text"> Calendar </span>
                        </a>
                    </li>

                    <li className="side-nav-item">
                        <a href="apps-email.html" className="side-nav-link">
                            <span className="menu-icon"><i className="ti ti-inbox"></i></span>
                            <span className="menu-text"> Email </span>
                        </a>
                    </li>

                    <li className="side-nav-item">
                        <a href="apps-file-manager.html" className="side-nav-link">
                            <span className="menu-icon"><i className="ti ti-folder-filled"></i></span>
                            <span className="menu-text"> File Manager </span>
                        </a>
                    </li>

                    <li className="side-nav-item">
                        <a data-bs-toggle="collapse" href="#sidebarEcommerce" aria-expanded="false" aria-controls="sidebarEcommerce" className="side-nav-link">
                            <span className="menu-icon"><i className="ti ti-basket-filled"></i></span>
                            <span className="menu-text"> Ecommerce </span>
                            <span className="menu-arrow"></span>
                        </a>
                        <div className="collapse" id="sidebarEcommerce">
                            <ul className="sub-menu">
                                <li className="side-nav-item">
                                    <a href="apps-ecommerce-products.html" className="side-nav-link">
                                        <span className="menu-text">Products</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="apps-ecommerce-products-grid.html" className="side-nav-link">
                                        <span className="menu-text">Products Grid</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="apps-ecommerce-product-details.html" className="side-nav-link">
                                        <span className="menu-text">Product Details</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="apps-ecommerce-products-add.html" className="side-nav-link">
                                        <span className="menu-text">Add Products</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="apps-ecommerce-categories.html" className="side-nav-link">
                                        <span className="menu-text">Categories</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="apps-ecommerce-orders.html" className="side-nav-link">
                                        <span className="menu-text">Orders</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="apps-ecommerce-order-details.html" className="side-nav-link">
                                        <span className="menu-text">Order Details</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="apps-ecommerce-customers.html" className="side-nav-link">
                                        <span className="menu-text">Customers</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="apps-ecommerce-sellers.html" className="side-nav-link">
                                        <span className="menu-text">Sellers</span>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </li>

                    <li className="side-nav-item">
                        <a data-bs-toggle="collapse" href="#sidebarInvoice" aria-expanded="false" aria-controls="sidebarInvoice" className="side-nav-link">
                            <span className="menu-icon"><i className="ti ti-file-invoice"></i></span>
                            <span className="menu-text"> Invoice</span>
                            <span className="menu-arrow"></span>
                        </a>
                        <div className="collapse" id="sidebarInvoice">
                            <ul className="sub-menu">
                                <li className="side-nav-item">
                                    <a href="apps-invoices.html" className="side-nav-link">
                                        <span className="menu-text">Invoices</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="apps-invoice-details.html" className="side-nav-link">
                                        <span className="menu-text">View Invoice</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="apps-invoice-create.html" className="side-nav-link">
                                        <span className="menu-text">Create Invoice</span>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </li>

                    <li className="side-nav-item">
                        <a data-bs-toggle="collapse" href="#sidebarPages" aria-expanded="false" aria-controls="sidebarPages" className="side-nav-link">
                            <span className="menu-icon"><i className="ti ti-files"></i></span>
                            <span className="menu-text"> Pages </span>
                            <span className="menu-arrow"></span>
                        </a>
                        <div className="collapse" id="sidebarPages">
                            <ul className="sub-menu">
                                <li className="side-nav-item">
                                    <a href="pages-starter.html" className="side-nav-link">
                                        <span className="menu-text">Starter Page</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="pages-faq.html" className="side-nav-link">
                                        <span className="menu-text">FAQ</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="pages-maintenance.html" className="side-nav-link">
                                        <span className="menu-text">Maintenance</span>
                                    </a>
                                </li>                      
                                <li className="side-nav-item">
                                    <a href="pages-timeline.html" className="side-nav-link">
                                        <span className="menu-text">Timeline</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="pages-coming-soon.html" className="side-nav-link">
                                        <span className="menu-text">Coming Soon</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="pages-pricing.html" className="side-nav-link">
                                        <span className="menu-text">Pricing</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="pages-terms-conditions.html" className="side-nav-link">
                                        <span className="menu-text">Terms &amp; Conditions</span>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </li>

                    <li className="side-nav-item">
                        <a data-bs-toggle="collapse" href="#sidebarPagesAuth" aria-expanded="false" aria-controls="sidebarPagesAuth" className="side-nav-link">
                            <span className="menu-icon"><i className="ti ti-lock-filled"></i></span>
                            <span className="menu-text"> Auth Pages </span>
                            <span className="menu-arrow"></span>
                        </a>
                        <div className="collapse" id="sidebarPagesAuth">
                            <ul className="sub-menu">
                                <li className="side-nav-item">
                                    <a href="auth-login.html" className="side-nav-link">
                                        <span className="menu-text">Login</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="auth-register.html" className="side-nav-link">
                                        <span className="menu-text">Register</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="auth-logout.html" className="side-nav-link">
                                        <span className="menu-text">Logout</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="auth-recoverpw.html" className="side-nav-link">
                                        <span className="menu-text">Recover Password</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="auth-createpw.html" className="side-nav-link">
                                        <span className="menu-text">Create Password</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="auth-lock-screen.html" className="side-nav-link">
                                        <span className="menu-text">Lock Screen</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="auth-confirm-mail.html" className="side-nav-link">
                                        <span className="menu-text">Confirm Mail</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="auth-login-pin.html" className="side-nav-link">
                                        <span className="menu-text">Login with PIN</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="auth-2fa.html" className="side-nav-link">
                                        <span className="menu-text">2FA</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="auth-account-deactivation.html" className="side-nav-link">
                                        <span className="menu-text">Account Deactivation</span>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </li>

                    <li className="side-nav-item">
                        <a data-bs-toggle="collapse" href="#sidebarPagesError" aria-expanded="false" aria-controls="sidebarPagesError" className="side-nav-link">
                            <span className="menu-icon"><i className="ti ti-server-2"></i></span>
                            <span className="menu-text"> Error Pages </span>
                            <span className="menu-arrow"></span>
                        </a>
                        <div className="collapse" id="sidebarPagesError">
                            <ul className="sub-menu">
                                <li className="side-nav-item">
                                    <a href="error-401.html" className="side-nav-link">
                                        <span className="menu-text">401 Unauthorized</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="error-400.html" className="side-nav-link">
                                        <span className="menu-text">400 Bad Request</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="error-403.html" className="side-nav-link">
                                        <span className="menu-text">403 Forbidden</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="error-404.html" className="side-nav-link">
                                        <span className="menu-text">404 Not Found</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="error-408.html" className="side-nav-link">
                                        <span className="menu-text">408 Request Timeout</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="error-500.html" className="side-nav-link">
                                        <span className="menu-text">500 Internal Server</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="error-501.html" className="side-nav-link">
                                        <span className="menu-text">501 Not Implemented</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="error-502.html" className="side-nav-link">
                                        <span className="menu-text">502 Service Overloaded</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="error-service-unavailable.html" className="side-nav-link">
                                        <span className="menu-text">Service Unavailable</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="error-404-alt.html" className="side-nav-link">
                                        <span className="menu-text">Error 404 Alt</span>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </li>

                    <li className="side-nav-title mt-2">Components</li>

                    <li className="side-nav-item">
                        <a data-bs-toggle="collapse" href="#sidebarBaseUI" aria-expanded="false" aria-controls="sidebarBaseUI" className="side-nav-link">
                            <span className="menu-icon"><i className="ti ti-brightness-filled"></i></span>
                            <span className="menu-text"> Base UI </span>
                            <span className="menu-arrow"></span>
                        </a>
                        <div className="collapse" id="sidebarBaseUI">
                            <ul className="sub-menu">
                                <li className="side-nav-item">
                                    <a href="ui-accordions.html" className="side-nav-link">
                                        <span className="menu-text">Accordions</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="ui-alerts.html" className="side-nav-link">
                                        <span className="menu-text">Alerts</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="ui-avatars.html" className="side-nav-link">
                                        <span className="menu-text">Avatars</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="ui-badges.html" className="side-nav-link">
                                        <span className="menu-text">Badges</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="ui-breadcrumb.html" className="side-nav-link">
                                        <span className="menu-text">Breadcrumb</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="ui-buttons.html" className="side-nav-link">
                                        <span className="menu-text">Buttons</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="ui-cards.html" className="side-nav-link">
                                        <span className="menu-text">Cards</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="ui-carousel.html" className="side-nav-link">
                                        <span className="menu-text">Carousel</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="ui-collapse.html" className="side-nav-link">
                                        <span className="menu-text">Collapse</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="ui-dropdowns.html" className="side-nav-link">
                                        <span className="menu-text">Dropdowns</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="ui-ratios.html" className="side-nav-link">
                                        <span className="menu-text">Ratios</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="ui-grid.html" className="side-nav-link">
                                        <span className="menu-text">Grid</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="ui-links.html" className="side-nav-link">
                                        <span className="menu-text">Links</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="ui-list-group.html" className="side-nav-link">
                                        <span className="menu-text">List Group</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="ui-modals.html" className="side-nav-link">
                                        <span className="menu-text">Modals</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="ui-notifications.html" className="side-nav-link">
                                        <span className="menu-text">Notifications</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="ui-offcanvas.html" className="side-nav-link">
                                        <span className="menu-text">Offcanvas</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="ui-placeholders.html" className="side-nav-link">
                                        <span className="menu-text">Placeholders</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="ui-pagination.html" className="side-nav-link">
                                        <span className="menu-text">Pagination</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="ui-popovers.html" className="side-nav-link">
                                        <span className="menu-text">Popovers</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="ui-progress.html" className="side-nav-link">
                                        <span className="menu-text">Progress</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="ui-scrollspy.html" className="side-nav-link">
                                        <span className="menu-text">Scrollspy</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="ui-spinners.html" className="side-nav-link">
                                        <span className="menu-text">Spinners</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="ui-tabs.html" className="side-nav-link">
                                        <span className="menu-text">Tabs</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="ui-tooltips.html" className="side-nav-link">
                                        <span className="menu-text">Tooltips</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="ui-typography.html" className="side-nav-link">
                                        <span className="menu-text">Typography</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="ui-utilities.html" className="side-nav-link">
                                        <span className="menu-text">Utilities</span>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </li>

                    <li className="side-nav-item">
                        <a data-bs-toggle="collapse" href="#sidebarExtendedUI" aria-expanded="false" aria-controls="sidebarExtendedUI" className="side-nav-link">
                            <span className="menu-icon"><i className="ti ti-alien-filled"></i></span>
                            <span className="menu-text"> Extended UI </span>
                            <span className="menu-arrow"></span>
                        </a>
                        <div className="collapse" id="sidebarExtendedUI">
                            <ul className="sub-menu">
                                <li className="side-nav-item">
                                    <a href="extended-dragula.html" className="side-nav-link">
                                        <span className="menu-text">Dragula</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="extended-sweetalerts.html" className="side-nav-link">
                                        <span className="menu-text">Sweet Alerts</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="extended-ratings.html" className="side-nav-link">
                                        <span className="menu-text">Ratings</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="extended-scrollbar.html" className="side-nav-link">
                                        <span className="menu-text">Scrollbar</span>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </li>

                    <li className="side-nav-item">
                        <a data-bs-toggle="collapse" href="#sidebarIcons" aria-expanded="false" aria-controls="sidebarIcons" className="side-nav-link">
                            <span className="menu-icon"><i className="ti ti-leaf"></i></span>
                            <span className="menu-text"> Icons </span>
                            <span className="menu-arrow"></span>
                        </a>
                        <div className="collapse" id="sidebarIcons">
                            <ul className="sub-menu">
                                <li className="side-nav-item">
                                    <a href="icons-tabler.html" className="side-nav-link">
                                        <span className="menu-text">Tabler</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="icons-solar.html" className="side-nav-link">
                                        <span className="menu-text">Solar</span>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </li>

                    <li className="side-nav-item">
                        <a data-bs-toggle="collapse" href="#sidebarCharts" aria-expanded="false" aria-controls="sidebarCharts" className="side-nav-link">
                            <span className="menu-icon"><i className="ti ti-chart-arcs"></i></span>
                            <span className="menu-text"> Charts </span>
                            <span className="menu-arrow"></span>
                        </a>
                        <div className="collapse" id="sidebarCharts">
                            <ul className="sub-menu">
                                <li className="side-nav-item">
                                    <a href="charts-apex-area.html" className="side-nav-link">
                                        <span className="menu-text">Area</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="charts-apex-bar.html" className="side-nav-link">
                                        <span className="menu-text">Bar</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="charts-apex-bubble.html" className="side-nav-link">
                                        <span className="menu-text">Bubble</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="charts-apex-candlestick.html" className="side-nav-link">
                                        <span className="menu-text">Candlestick</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="charts-apex-column.html" className="side-nav-link">
                                        <span className="menu-text">Column</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="charts-apex-heatmap.html" className="side-nav-link">
                                        <span className="menu-text">Heatmap</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="charts-apex-line.html" className="side-nav-link">
                                        <span className="menu-text">Line</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="charts-apex-mixed.html" className="side-nav-link">
                                        <span className="menu-text">Mixed</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="charts-apex-timeline.html" className="side-nav-link">
                                        <span className="menu-text">Timeline</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="charts-apex-boxplot.html" className="side-nav-link">
                                        <span className="menu-text">Boxplot</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="charts-apex-treemap.html" className="side-nav-link">
                                        <span className="menu-text">Treemap</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="charts-apex-pie.html" className="side-nav-link">
                                        <span className="menu-text">Pie</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="charts-apex-radar.html" className="side-nav-link">
                                        <span className="menu-text">Radar</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="charts-apex-radialbar.html" className="side-nav-link">
                                        <span className="menu-text">RadialBar</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="charts-apex-scatter.html" className="side-nav-link">
                                        <span className="menu-text">Scatter</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="charts-apex-polar-area.html" className="side-nav-link">
                                        <span className="menu-text">Polar Area</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="charts-apex-sparklines.html" className="side-nav-link">
                                        <span className="menu-text">Sparklines</span>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </li>

                    <li className="side-nav-item">
                        <a data-bs-toggle="collapse" href="#sidebarForms" aria-expanded="false" aria-controls="sidebarForms" className="side-nav-link">
                            <span className="menu-icon"><i className="ti ti-forms"></i></span>
                            <span className="menu-text"> Forms </span>
                            <span className="menu-arrow"></span>
                        </a>
                        <div className="collapse" id="sidebarForms">
                            <ul className="sub-menu">
                                <li className="side-nav-item">
                                    <a href="form-elements.html" className="side-nav-link">
                                        <span className="menu-text">Basic Elements</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="form-inputmask.html" className="side-nav-link">
                                        <span className="menu-text">Inputmask</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="form-picker.html" className="side-nav-link">
                                        <span className="menu-text">Picker</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="form-select.html" className="side-nav-link">
                                        <span className="menu-text">Select</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="form-range-slider.html" className="side-nav-link">
                                        <span className="menu-text">Range Slider</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="form-validation.html" className="side-nav-link">
                                        <span className="menu-text">Validation</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="form-wizard.html" className="side-nav-link">
                                        <span className="menu-text">Wizard</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="form-fileuploads.html" className="side-nav-link">
                                        <span className="menu-text">File Uploads</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="form-editors.html" className="side-nav-link">
                                        <span className="menu-text">Editors</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="form-layouts.html" className="side-nav-link">
                                        <span className="menu-text">Layouts</span>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </li>

                    <li className="side-nav-item">
                        <a data-bs-toggle="collapse" href="#sidebarTables" aria-expanded="false" aria-controls="sidebarTables" className="side-nav-link">
                            <span className="menu-icon"><i className="ti ti-table-filled"></i></span>
                            <span className="menu-text"> Tables </span>
                            <span className="menu-arrow"></span>
                        </a>
                        <div className="collapse" id="sidebarTables">
                            <ul className="sub-menu">
                                <li className="side-nav-item">
                                    <a href="tables-basic.html" className="side-nav-link">
                                        <span className="menu-text">Basic Tables</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="tables-gridjs.html" className="side-nav-link">
                                        <span className="menu-text">Gridjs Tables</span>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </li>

                    <li className="side-nav-item">
                        <a data-bs-toggle="collapse" href="#sidebarMaps" aria-expanded="false" aria-controls="sidebarMaps" className="side-nav-link">
                            <span className="menu-icon"><i className="ti ti-map-pin-filled"></i></span>
                            <span className="menu-text"> Maps </span>
                            <span className="menu-arrow"></span>
                        </a>
                        <div className="collapse" id="sidebarMaps">
                            <ul className="sub-menu">
                                <li className="side-nav-item">
                                    <a href="maps-google.html" className="side-nav-link">
                                        <span className="menu-text">Google Maps</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="maps-vector.html" className="side-nav-link">
                                        <span className="menu-text">Vector Maps</span>
                                    </a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="maps-leaflet.html" className="side-nav-link">
                                        <span className="menu-text">Leaflet Maps</span>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </li>

                    <li className="side-nav-title mt-2">
                        More
                    </li>

                    <li className="side-nav-item">
                        <a data-bs-toggle="collapse" href="#sidebarLayouts" aria-expanded="false" aria-controls="sidebarLayouts" className="side-nav-link">
                            <span className="menu-icon"><i className="ti ti-layout-filled"></i></span>
                            <span className="menu-text"> Layouts </span>
                            <span className="menu-arrow"></span>
                        </a>
                        <div className="collapse" id="sidebarLayouts">
                            <ul className="sub-menu">                        
                                <li className="side-nav-item">
                                    <a href="layouts-horizontal.html" target="_blank" className="side-nav-link">Horizontal</a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="layouts-full.html" target="_blank" className="side-nav-link">Full View</a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="layouts-fullscreen.html" target="_blank" className="side-nav-link">Fullscreen View</a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="layouts-hover.html" target="_blank" className="side-nav-link">Hover Menu</a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="layouts-compact.html" target="_blank" className="side-nav-link">Compact</a>
                                </li>
                                <li className="side-nav-item">
                                    <a href="layouts-icon-view.html" target="_blank" className="side-nav-link">Icon View</a>
                                </li>
                            </ul>
                        </div>
                    </li>

                    <li className="side-nav-item">
                        <a data-bs-toggle="collapse" href="#sidebarMultiLevel" aria-expanded="false" aria-controls="sidebarMultiLevel" className="side-nav-link">
                            <span className="menu-icon"><i className="ti ti-box-multiple-3"></i></span>
                            <span className="menu-text"> Multi Level </span>
                            <span className="menu-arrow"></span>
                        </a>
                        <div className="collapse" id="sidebarMultiLevel">
                            <ul className="sub-menu">
                                <li className="side-nav-item">
                                    <a data-bs-toggle="collapse" href="#sidebarSecondLevel" aria-expanded="false" aria-controls="sidebarSecondLevel" className="side-nav-link">
                                        <span className="menu-text"> Second Level </span>
                                        <span className="menu-arrow"></span>
                                    </a>
                                    <div className="collapse" id="sidebarSecondLevel">
                                        <ul className="sub-menu">
                                            <li className="side-nav-item">
                                                <a href="javascript: void(0);" className="side-nav-link">
                                                    <span className="menu-text">Item 1</span>
                                                </a>
                                            </li>
                                            <li className="side-nav-item">
                                                <a href="javascript: void(0);" className="side-nav-link">
                                                    <span className="menu-text">Item 2</span>
                                                </a>
                                            </li>
                                        </ul>
                                    </div>
                                </li>
                                <li className="side-nav-item">
                                    <a data-bs-toggle="collapse" href="#sidebarThirdLevel" aria-expanded="false" aria-controls="sidebarThirdLevel" className="side-nav-link">
                                        <span className="menu-text"> Third Level </span>
                                        <span className="menu-arrow"></span>
                                    </a>
                                    <div className="collapse" id="sidebarThirdLevel">
                                        <ul className="sub-menu">
                                            <li className="side-nav-item">
                                                <a href="javascript: void(0);" className="side-nav-link">Item 1</a>
                                            </li>
                                            <li className="side-nav-item">
                                                <a data-bs-toggle="collapse" href="#sidebarFourthLevel" aria-expanded="false" aria-controls="sidebarFourthLevel" className="side-nav-link">
                                                    <span className="menu-text"> Item 2 </span>
                                                    <span className="menu-arrow"></span>
                                                </a>
                                                <div className="collapse" id="sidebarFourthLevel">
                                                    <ul className="sub-menu">
                                                        <li className="side-nav-item">
                                                            <a href="javascript: void(0);" className="side-nav-link">
                                                                <span className="menu-text">Item 2.1</span>
                                                            </a>
                                                        </li>
                                                        <li className="side-nav-item">
                                                            <a href="javascript: void(0);" className="side-nav-link">
                                                                <span className="menu-text">Item 2.2</span>
                                                            </a>
                                                        </li>
                                                    </ul>
                                                </div>
                                            </li>
                                        </ul>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </li>
                </ul>

                <div className="clearfix"></div>
            </div></div></div></div><div className="simplebar-placeholder" style={{width:"69px", height:"1135px"}}></div></div><div className="simplebar-track simplebar-horizontal" style={{visibility:"hidden"}}><div className="simplebar-scrollbar" style={{width:"0px", display:"none", transform:"translate3d(0px, 0px, 0px)"}}></div></div><div className="simplebar-track simplebar-vertical" style={{visibility:"hidden"}}><div className="simplebar-scrollbar" style={{height:"0px",transform:"translate3d(0px, 0px, 0px)"}}></div></div></div>
        </div>
    )
}

export default StartNav;