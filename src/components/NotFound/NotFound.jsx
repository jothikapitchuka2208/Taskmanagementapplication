import "./NotFound.css"
// import react from 'react';


const NotFound = () => {
    return(
       <div className="not-found-container">
          <div className="not-found-card">
             <h1 className="not-found-title">404</h1>
             <p className="not-found-message">Page Not Found</p>
             <p className="not-found-description">Page you are looking for does not exist or was moved</p>
             <button className="not-found-button" onClick={() => window.location.href = '/dashboard'}>Go to Dashboard</button>
          </div>   
      </div>
    )
}
export default NotFound