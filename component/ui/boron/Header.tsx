const Header = ({
    isAuth = false
}) => {
    return (
        
        <header className="app-topbar">
        <div className="page-container topbar-menu">
            <div className="d-flex align-items-center gap-2">
            {/* Brand Logo */}
            <a href="index.html" className="logo">
                <span className="logo-light">
                <span className="logo-lg">
                    <img src="/asset/boron/images/logo.png" alt="logo" />
                </span>
                <span className="logo-sm">
                    <img src="/asset/boron/images/logo-sm.png" alt="small logo" />
                </span>
                </span>
                <span className="logo-dark">
                <span className="logo-lg">
                    <img src="/asset/boron/images/logo-dark.png" alt="dark logo" />
                </span>
                <span className="logo-sm">
                    <img src="/asset/boron/images/logo-sm.png" alt="small logo" />
                </span>
                </span>
            </a>
            {/* Sidebar Menu Toggle Button */}
            <button className="sidenav-toggle-button btn btn-secondary btn-icon">
                <i className="ti ti-menu-deep fs-24" />
            </button>
            
            {/* end topbar-item */}
            </div>
            <div className="d-flex align-items-center gap-2">
            {/* Language Dropdown */}
            <div className="topbar-item">
                <div className="dropdown">
                <button
                    className="topbar-link btn btn-outline-primary btn-icon"
                    data-bs-toggle="dropdown"
                    data-bs-offset="0,24"
                    type="button"
                    aria-haspopup="false"
                    aria-expanded="false"
                >
                    <img
                    src="/asset/boron/images/flags/us.svg"
                    alt="user-image"
                    className="w-100 rounded"
                    height={18}
                    id="selected-language-image"
                    />
                </button>
                <div className="dropdown-menu dropdown-menu-end">
                    {/* item*/}
                    <a
                    href="javascript:void(0);"
                    className="dropdown-item"
                    data-translator-lang="en"
                    >
                    <img
                        src="/asset/boron/images/flags/us.svg"
                        alt="user-image"
                        className="me-1 rounded"
                        height={18}
                        data-translator-image=""
                    />{" "}
                    <span className="align-middle">English</span>
                    </a>
                    {/* item*/}
                    <a
                    href="javascript:void(0);"
                    className="dropdown-item"
                    data-translator-lang="hi"
                    >
                    <img
                        src="/asset/boron/images/flags/in.svg"
                        alt="user-image"
                        className="me-1 rounded"
                        height={18}
                        data-translator-image=""
                    />{" "}
                    <span className="align-middle">Hindi</span>
                    </a>
                    {/* item*/}
                    <a href="javascript:void(0);" className="dropdown-item">
                    <img
                        src="/asset/boron/images/flags/de.svg"
                        alt="user-image"
                        className="me-1 rounded"
                        height={18}
                    />{" "}
                    <span className="align-middle">German</span>
                    </a>
                    {/* item*/}
                    <a href="javascript:void(0);" className="dropdown-item">
                    <img
                        src="/asset/boron/images/flags/it.svg"
                        alt="user-image"
                        className="me-1 rounded"
                        height={18}
                    />{" "}
                    <span className="align-middle">Italian</span>
                    </a>
                    {/* item*/}
                    <a href="javascript:void(0);" className="dropdown-item">
                    <img
                        src="/asset/boron/images/flags/es.svg"
                        alt="user-image"
                        className="me-1 rounded"
                        height={18}
                    />{" "}
                    <span className="align-middle">Spanish</span>
                    </a>
                    {/* item*/}
                    <a href="javascript:void(0);" className="dropdown-item">
                    <img
                        src="/asset/boron/images/flags/ru.svg"
                        alt="user-image"
                        className="me-1 rounded"
                        height={18}
                    />{" "}
                    <span className="align-middle">Russian</span>
                    </a>
                </div>
                </div>
            </div>
            {/* Light/Dark Mode Button */}
            <div className="topbar-item d-none d-sm-flex">
                <button
                className="topbar-link btn btn-outline-primary btn-icon"
                id="light-dark-mode"
                type="button"
                >
                <i className="ti ti-moon fs-22" />
                </button>
            </div>
            {/* Notification Dropdown */}
            <div className="topbar-item">
                <div className="dropdown">
                <button
                    className="topbar-link btn btn-outline-primary btn-icon dropdown-toggle drop-arrow-none"
                    data-bs-toggle="dropdown"
                    data-bs-offset="0,24"
                    type="button"
                    data-bs-auto-close="outside"
                    aria-haspopup="false"
                    aria-expanded="false"
                >
                    <i className="ti ti-bell animate-ring fs-22" />
                    <span className="noti-icon-badge" />
                </button>
                <div
                    className="dropdown-menu p-0 dropdown-menu-end dropdown-menu-lg"
                    style={{ minHeight: 300 }}
                >
                    <div className="p-3 border-bottom border-dashed">
                    <div className="row align-items-center">
                        <div className="col">
                        <h6 className="m-0 fs-16 fw-semibold"> Notifications</h6>
                        </div>
                        <div className="col-auto">
                        <div className="dropdown">
                            <a
                            href="#"
                            className="dropdown-toggle drop-arrow-none link-dark"
                            data-bs-toggle="dropdown"
                            data-bs-offset="0,15"
                            aria-expanded="false"
                            >
                            <i className="ti ti-settings fs-22 align-middle" />
                            </a>
                            <div className="dropdown-menu dropdown-menu-end">
                            {/* item*/}
                            <a href="javascript:void(0);" className="dropdown-item">
                                Mark as Read
                            </a>
                            {/* item*/}
                            <a href="javascript:void(0);" className="dropdown-item">
                                Delete All
                            </a>
                            {/* item*/}
                            <a href="javascript:void(0);" className="dropdown-item">
                                Do not Disturb
                            </a>
                            {/* item*/}
                            <a href="javascript:void(0);" className="dropdown-item">
                                Other Settings
                            </a>
                            </div>
                        </div>
                        </div>
                    </div>
                    </div>
                    <div
                    className="position-relative z-2 rounded-0"
                    style={{ maxHeight: 300 }}
                    data-simplebar="init"
                    >
                    <div className="simplebar-wrapper" style={{ margin: 0 }}>
                        <div className="simplebar-height-auto-observer-wrapper">
                        <div className="simplebar-height-auto-observer" />
                        </div>
                        <div className="simplebar-mask">
                        <div
                            className="simplebar-offset"
                            style={{ right: 0, bottom: 0 }}
                        >
                            <div
                            className="simplebar-content-wrapper"
                            tabIndex={0}
                            role="region"
                            aria-label="scrollable content"
                            style={{ height: "auto", overflow: "hidden" }}
                            >
                            <div className="simplebar-content" style={{ padding: 0 }}>
                                {/* item*/}
                                <div
                                className="dropdown-item notification-item py-2 text-wrap active"
                                id="notification-1"
                                >
                                <span className="d-flex align-items-center">
                                    <span className="me-3 position-relative flex-shrink-0">
                                    <img
                                        src="/asset/boron/images/users/avatar-2.jpg"
                                        className="avatar-md rounded-circle"
                                        alt=""
                                    />
                                    <span className="position-absolute rounded-pill bg-danger notification-badge">
                                        <i className="ti ti-message-circle" />
                                        <span className="visually-hidden">
                                        unread messages
                                        </span>
                                    </span>
                                    </span>
                                    <span className="flex-grow-1 text-muted">
                                    <span className="fw-medium text-body">
                                        Glady Haid
                                    </span>{" "}
                                    commented on{" "}
                                    <span className="fw-medium text-body">
                                        paces admin status
                                    </span>
                                    <br />
                                    <span className="fs-12">25m ago</span>
                                    </span>
                                    <span className="notification-item-close">
                                    <button
                                        type="button"
                                        className="btn btn-ghost-danger rounded-circle btn-sm btn-icon"
                                        data-dismissible="#notification-1"
                                    >
                                        <i className="ti ti-x fs-16" />
                                    </button>
                                    </span>
                                </span>
                                </div>
                                {/* item*/}
                                <div
                                className="dropdown-item notification-item py-2 text-wrap"
                                id="notification-2"
                                >
                                <span className="d-flex align-items-center">
                                    <span className="me-3 position-relative flex-shrink-0">
                                    <img
                                        src="/asset/boron/images/users/avatar-4.jpg"
                                        className="avatar-md rounded-circle"
                                        alt=""
                                    />
                                    <span className="position-absolute rounded-pill bg-info notification-badge">
                                        <i className="ti ti-currency-dollar" />
                                        <span className="visually-hidden">
                                        unread messages
                                        </span>
                                    </span>
                                    </span>
                                    <span className="flex-grow-1 text-muted">
                                    <span className="fw-medium text-body">
                                        Tommy Berry
                                    </span>{" "}
                                    donated{" "}
                                    <span className="text-success">$100.00</span> for{" "}
                                    <span className="fw-medium text-body">
                                        Carbon removal program
                                    </span>
                                    <br />
                                    <span className="fs-12">58m ago</span>
                                    </span>
                                    <span className="notification-item-close">
                                    <button
                                        type="button"
                                        className="btn btn-ghost-danger rounded-circle btn-sm btn-icon"
                                        data-dismissible="#notification-2"
                                    >
                                        <i className="ti ti-x fs-16" />
                                    </button>
                                    </span>
                                </span>
                                </div>
                                {/* item*/}
                                <div
                                className="dropdown-item notification-item py-2 text-wrap"
                                id="notification-3"
                                >
                                <span className="d-flex align-items-center">
                                    <div className="avatar-md flex-shrink-0 me-3">
                                    <span className="avatar-title bg-success-subtle text-success rounded-circle fs-22">
                                        {/* <iconify-icon icon="solar:wallet-money-bold-duotone" /> */}
                                    </span>
                                    </div>
                                    <span className="flex-grow-1 text-muted">
                                    You withdraw a{" "}
                                    <span className="fw-medium text-body">$500</span>{" "}
                                    by{" "}
                                    <span className="fw-medium text-body">
                                        New York ATM
                                    </span>
                                    <br />
                                    <span className="fs-12">2h ago</span>
                                    </span>
                                    <span className="notification-item-close">
                                    <button
                                        type="button"
                                        className="btn btn-ghost-danger rounded-circle btn-sm btn-icon"
                                        data-dismissible="#notification-3"
                                    >
                                        <i className="ti ti-x fs-16" />
                                    </button>
                                    </span>
                                </span>
                                </div>
                                {/* item*/}
                                <div
                                className="dropdown-item notification-item py-2 text-wrap"
                                id="notification-4"
                                >
                                <span className="d-flex align-items-center">
                                    <span className="me-3 position-relative flex-shrink-0">
                                    <img
                                        src="/asset/boron/images/users/avatar-7.jpg"
                                        className="avatar-md rounded-circle"
                                        alt=""
                                    />
                                    <span className="position-absolute rounded-pill bg-secondary notification-badge">
                                        <i className="ti ti-plus" />
                                        <span className="visually-hidden">
                                        unread messages
                                        </span>
                                    </span>
                                    </span>
                                    <span className="flex-grow-1 text-muted">
                                    <span className="fw-medium text-body">
                                        Richard Allen
                                    </span>{" "}
                                    followed you in{" "}
                                    <span className="fw-medium text-body">
                                        Facebook
                                    </span>
                                    <br />
                                    <span className="fs-12">3h ago</span>
                                    </span>
                                    <span className="notification-item-close">
                                    <button
                                        type="button"
                                        className="btn btn-ghost-danger rounded-circle btn-sm btn-icon"
                                        data-dismissible="#notification-4"
                                    >
                                        <i className="ti ti-x fs-16" />
                                    </button>
                                    </span>
                                </span>
                                </div>
                                {/* item*/}
                                <div
                                className="dropdown-item notification-item py-2 text-wrap"
                                id="notification-5"
                                >
                                <span className="d-flex align-items-center">
                                    <span className="me-3 position-relative flex-shrink-0">
                                    <img
                                        src="/asset/boron/images/users/avatar-10.jpg"
                                        className="avatar-md rounded-circle"
                                        alt=""
                                    />
                                    <span className="position-absolute rounded-pill bg-danger notification-badge">
                                        <i className="ti ti-heart-filled" />
                                        <span className="visually-hidden">
                                        unread messages
                                        </span>
                                    </span>
                                    </span>
                                    <span className="flex-grow-1 text-muted">
                                    <span className="fw-medium text-body">
                                        Victor Collier
                                    </span>{" "}
                                    liked you recent photo in{" "}
                                    <span className="fw-medium text-body">
                                        Instagram
                                    </span>
                                    <br />
                                    <span className="fs-12">10h ago</span>
                                    </span>
                                    <span className="notification-item-close">
                                    <button
                                        type="button"
                                        className="btn btn-ghost-danger rounded-circle btn-sm btn-icon"
                                        data-dismissible="#notification-5"
                                    >
                                        <i className="ti ti-x fs-16" />
                                    </button>
                                    </span>
                                </span>
                                </div>
                            </div>
                            </div>
                        </div>
                        </div>
                        <div
                        className="simplebar-placeholder"
                        style={{ width: 0, height: 0 }}
                        />
                    </div>
                    <div
                        className="simplebar-track simplebar-horizontal"
                        style={{ visibility: "hidden" }}
                    >
                        <div
                        className="simplebar-scrollbar"
                        style={{ width: 0, display: "none" }}
                        />
                    </div>
                    <div
                        className="simplebar-track simplebar-vertical"
                        style={{ visibility: "hidden" }}
                    >
                        <div
                        className="simplebar-scrollbar"
                        style={{ height: 0, display: "none" }}
                        />
                    </div>
                    </div>
                    {/* All*/}
                    <a
                    href="javascript:void(0);"
                    className="dropdown-item notification-item text-center text-reset text-decoration-underline link-offset-2 fw-bold notify-item border-top border-light py-2"
                    >
                    View All
                    </a>
                </div>
                </div>
            </div>
            {/* User Dropdown */}
            {
                isAuth &&   <div className="topbar-item">
                                <div className="dropdown">
                                <a
                                    className="topbar-link btn btn-outline-primary dropdown-toggle drop-arrow-none"
                                    data-bs-toggle="dropdown"
                                    data-bs-offset="0,22"
                                    type="button"
                                    aria-haspopup="false"
                                    aria-expanded="false"
                                >
                                    <img
                                    src="/asset/boron/images/users/avatar-1.jpg"
                                    width={24}
                                    className="rounded-circle me-lg-2 d-flex"
                                    alt="user-image"
                                    />
                                    <span className="d-lg-flex flex-column gap-1 d-none">
                                    Dhanoo K.
                                    </span>
                                    <i className="ti ti-chevron-down d-none d-lg-block align-middle ms-2" />
                                </a>
                                <div className="dropdown-menu dropdown-menu-end">
                                    {/* item*/}
                                    <div className="dropdown-header noti-title">
                                    <h6 className="text-overflow m-0">Welcome !</h6>
                                    </div>
                                    {/* item*/}
                                    <a href="javascript:void(0);" className="dropdown-item">
                                    <i className="ti ti-user-hexagon me-1 fs-17 align-middle" />
                                    <span className="align-middle">My Account</span>
                                    </a>
                                    {/* item*/}
                                    <a href="javascript:void(0);" className="dropdown-item">
                                    <i className="ti ti-wallet me-1 fs-17 align-middle" />
                                    <span className="align-middle">
                                        Wallet : <span className="fw-semibold">$985.25</span>
                                    </span>
                                    </a>
                                    {/* item*/}
                                    <a href="javascript:void(0);" className="dropdown-item">
                                    <i className="ti ti-settings me-1 fs-17 align-middle" />
                                    <span className="align-middle">Settings</span>
                                    </a>
                                    {/* item*/}
                                    <a href="javascript:void(0);" className="dropdown-item">
                                    <i className="ti ti-lifebuoy me-1 fs-17 align-middle" />
                                    <span className="align-middle">Support</span>
                                    </a>
                                    <div className="dropdown-divider" />
                                    {/* item*/}
                                    <a href="javascript:void(0);" className="dropdown-item">
                                    <i className="ti ti-lock-square-rounded me-1 fs-17 align-middle" />
                                    <span className="align-middle">Lock Screen</span>
                                    </a>
                                    {/* item*/}
                                    <a
                                    href="javascript:void(0);"
                                    className="dropdown-item active fw-semibold text-danger"
                                    >
                                    <i className="ti ti-logout me-1 fs-17 align-middle" />
                                    <span className="align-middle">Sign Out</span>
                                    </a>
                                </div>
                                </div>
                            </div>
            }
            {/* Pricing */}
            {
                !isAuth  &&  <div className="topbar-item d-none d-sm-flex">
                                <button
                                className="topbar-link btn btn-outline-primary "
                                id="light-dark-mode"
                                type="button"
                                >
                                    Pricing
                                </button>
                            </div>
            }
            
            {/* Sign In/Up */}
            {
                !isAuth &&   <div className="topbar-item d-none d-sm-flex">
                                <button
                                className="topbar-link btn btn-outline-primary"
                                id="light-dark-mode"
                                type="button"
                                >
                                    Sign In/Up
                                </button>
                            </div>
            }
            </div>
        </div>
        </header>
    )
}

export default Header;