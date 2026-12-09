import img from '../../assets/images/Mastercard-Logo.wine.png'
import img2 from '../../assets/images/icons8-visa-48.png'
import img3 from '../../assets/images/paypal.png'
export default function Footer() {
    return (
        <footer className="bg-primary-subtle py-4 mt-5">
            <div className="container">
                <h4 className="text-primary fw-bold">Get the FreshCart app</h4>
                <p className="text-secondary">
                    We will send you a link, open it on your phone to download the app.
                </p>
                <div className="d-flex gap-2 mb-4">
                    <input type="email" className="form-control" placeholder="Email" aria-label="Email address"/>
                </div>
                <hr  className="border-primary opacity-25"/>
                <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
                    <div className="d-flex align-items-center gap-3">
                        <span className="text-primary fw-semibold">Payment Partners</span>
                        <img src={img2} width="40" alt="Visa" />
                        <img src={img} width="40" alt="Mastercard" />

                        <img src={img3} width="40" alt="Paypal" />
                    </div>

                    <div>
                        <span className="text-primary fw-semibold">Get deliveries with FreshCart</span>
                    </div>

                </div>

            </div>
        </footer>
    );
}