import './Feedback.css';
import feedback from '../../assets/images/feedback.jpg';
function Feedback(){
    return(
        <>
         <div className="heading-wrapper">
            <h1> Feedback</h1>
         </div>
         <div className='feedback-img-container'>
            <img className='feedback-img' src={feedback} alt='Feddback-img'/>
            <div className='text-boxes'>
                <h2 className='sub-head'>Send Me A <br></br> FeedBack</h2>
        
                <label className='label-heding'>Name</label>
                <input className='input-box' type='text' placeholder='Enter Your name'/>

                <label className='label-heding'>Email</label>
                <input className='input-box' type='text' placeholder='Enter Your email'/>

                <label className='label-heding'>Subject</label>
                <input className='input-box' type='text' placeholder='Enter Your subject'/>

                <label className='label-heding'>Message</label>
                <textarea className='text-area-box' placeholder='Enter Your message'></textarea>
                <button className='send-btn'>Send</button>
            </div>
            
         </div>
        </>
    )
}
export default Feedback