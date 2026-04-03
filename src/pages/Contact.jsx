export default function Contact(){
    return(
        <>
            <div>
                <h1>Contact Me</h1>
                <div className="contactcard">
                    <form>
                        <input type="text" name="name" placeholder="Your name" required/>
                        <input type="email" name="email" placeholder="Email" required/>
                        <textarea name="message" placeholder="Your message" style={{resize:'none'}} required/>
                        <button type="submit">Send</button>
                    </form>
                </div>
            </div>

            <div>
                <div id="icon">
                    <a href="https://www.instagram.com/" target="_blank"><i class="fa-brands fa-instagram"></i></a>
                    <a href="https://www.facebook.com/" target="_blank"><i class="fa-brands fa-facebook"></i></a>
                    <a href="https://github.com/" target="_blank"><i class="fa-brands fa-github"></i></a>
                    <a href="https://mail.google.com/" target="_blank"><i class="fas fa-envelope"></i></a>
                </div>
            </div>
        </>
    )
}