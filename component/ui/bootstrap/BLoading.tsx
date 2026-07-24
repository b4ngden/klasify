const BLoading = ({
    length=100,
}) => {
    return(
        <div className="progress">
            <div className="progress-bar progress-bar-striped progress-bar-animated" role="progressbar"  style={{width: length, backgroundColor: "#6c757d42"}}></div>
        </div>
    )
}

export default BLoading