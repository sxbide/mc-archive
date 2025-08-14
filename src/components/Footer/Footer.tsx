import './Footer.css';

import { motion, useScroll } from "motion/react";


function Footer() {

    return (
        <motion.footer className="footer"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.9 }}>
            <div className="container">
                <p className="text-center">
                    &copy; {new Date().getFullYear()} | the minecraft archive
                </p>
            </div>
        </motion.footer>
    )
}

export default Footer;