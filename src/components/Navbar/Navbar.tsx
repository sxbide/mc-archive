import './Navbar.css';
import { Icon } from '@iconify/react';
import { motion, useScroll } from 'motion/react';
import { Link } from 'react-router-dom';
import React, { useState } from 'react';


function Navbar() {

    const [isDarkMode, setIsDarkMode] = useState(false);


    function toggleDarkMode() {
        setIsDarkMode(!isDarkMode);

        const html = document.documentElement;

        if (!isDarkMode) {
            html.classList.add("dark-mode");
        } else {
            html.classList.remove("dark-mode");
        }
    }



    return (
        <motion.nav
            className="navbar"
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 80, damping: 12 }}
        >
            <motion.div
                className="mark"
                initial="hidden"
                animate="visible"
                variants={{
                    hidden: {},
                    visible: {
                        transition: { staggerChildren: 0.1 }
                    }
                }}
            >
                <motion.div
                    className="icon"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                >
                    <Icon icon='eos-icons:abstract' />
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                >

                </motion.h1>
            </motion.div>

            {/* <div className="links">
                <motion.a
                    className="home"
                    href="/"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                >
                    Home
                </motion.a>
                <Link
                    className="maps"
                    to="/maps">
                    Maps
                </Link>
            </div> */}

            <motion.div
                className="other"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.4 }}
            >
                <motion.a
                    className="submit"
                    href="#request"
                >
                    <Icon icon='charm:git-request' />
                    Request map for the archive
                </motion.a>


                {
                    isDarkMode ?
                        <div
                            className="discord"
                            onClick={toggleDarkMode}>
                            <Icon icon='mynaui:sun-solid' />
                        </div>

                        :
                        <div
                            className="discord"
                            onClick={toggleDarkMode}>
                            <Icon icon='mynaui:moon' />
                        </div>
                }

            </motion.div>
        </motion.nav>
    );
}

export default Navbar;
