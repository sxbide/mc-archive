import './Footer.css';

import { motion, useScroll } from "motion/react";
import { useEffect, useState } from "react";


function Footer() {

    const [commit, setCommit] = useState("")

    const fetchCommit = async () => {
        try {
            const response = await fetch(
                `https://api.github.com/repos/sxbide/mc-archive-data/commits?path=servers.json&per_page=1`,
            )
            const data = await response.json()
            if (data.length > 0) {
                setCommit(data[0].sha)
            }
        } catch (err) {
            console.error("Error fetching commit:", err)
        }
    };

    useEffect(() => {
        fetchCommit();
    }, []);


    return (
        <motion.footer className="footer"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.9 }}>
            <div className="container">
                <p className="text-center footer-text">
                     ⸻ developed by pesoxyz <a href={`https://github.com/sxbide/mc-archive-data/commit/` + commit}>{commit.slice(0, 7)}</a> ⸻
                </p>
            </div>

        </motion.footer>
    )
}

export default Footer;