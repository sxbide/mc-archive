import './HomePage.css';

import { motion, useScroll } from "motion/react";
import { Icon } from '@iconify/react';
import { useState } from 'react';

import DragLock from '../../components/DragLock/DragLock.tsx';

function HomePage() {
    const [captcha, setCaptcha] = useState('');
    const [captchaInput, setCaptchaInput] = useState('');
    const [captchaError, setCaptchaError] = useState('');

    const generateCaptcha = () => {
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        let result = '';
        for (let i = 0; i < 5; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    };

    if (!captcha) setCaptcha(generateCaptcha());

    const handleSubmit = (e) => {
        e.preventDefault();
        if (captchaInput.trim().toUpperCase() !== captcha) {
            setCaptchaError('Captcha is incorrect');
            setCaptcha(generateCaptcha());
            setCaptchaInput('');
            return;
        }
        setCaptchaError('');
        alert('Form submitted successfully!');
    };

    const maps = [
        {
            name: "Lorem impsum Map",
            version: "v2.1.0",
            creator: "CityBuilder",
            category: "Creative",
            uploadDate: "2023-06-18",
            size: "512.12 MB",
            downloads: 5421,
            preview: 'https://cdn.discordapp.com/attachments/1226177563429175316/1389677252505239612/image.png?ex=689ed68b&is=689d850b&hm=9205851fec99ae6982034e947c666576d78307c86a13e31ce5ea23acf51ffd9b&'
        },
        {
            name: "Lorem impsum Map",
            version: "v2.1.0",
            creator: "CityBuilder",
            category: "Creative",
            uploadDate: "2023-06-18",
            size: "512.12 MB",
            downloads: 5421,
            preview: 'https://cdn.discordapp.com/attachments/1226177563429175316/1389677252505239612/image.png?ex=689ed68b&is=689d850b&hm=9205851fec99ae6982034e947c666576d78307c86a13e31ce5ea23acf51ffd9b&'
        },
        {
            name: "Lorem impsum Map",
            version: "v2.1.0",
            creator: "CityBuilder",
            category: "Creative",
            uploadDate: "2023-06-18",
            size: "512.12 MB",
            downloads: 5421,
            preview: 'https://cdn.discordapp.com/attachments/1226177563429175316/1389677252505239612/image.png?ex=689ed68b&is=689d850b&hm=9205851fec99ae6982034e947c666576d78307c86a13e31ce5ea23acf51ffd9b&'
        },
        {
            name: "Lorem impsum Map",
            version: "v2.1.0",
            creator: "CityBuilder",
            category: "Creative",
            uploadDate: "2023-06-18",
            size: "512.12 MB",
            downloads: 5421,
            preview: 'https://cdn.discordapp.com/attachments/1226177563429175316/1389677252505239612/image.png?ex=689ed68b&is=689d850b&hm=9205851fec99ae6982034e947c666576d78307c86a13e31ce5ea23acf51ffd9b&'
        }
    ];

    const title = "Welcome to the archive";

    const wordVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: i => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: i * 0.4,
                type: "bounce",
                stiffness: 400,
                damping: 15,
            }
        })
    };


    return (
        <motion.div
            className="homepage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
        >

            <motion.div className="background"
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 0.1, y: 0 }}
                transition={{ duration: 2 }}
            >

            </motion.div>

            <motion.header
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="home-header">

                <div className="content">
                    <h1>
                        {title.split(" ").map((word, i) => (
                            <motion.span
                                key={i}
                                custom={i}
                                variants={wordVariants}
                                initial="hidden"
                                animate="visible"
                                style={{ display: "inline-block", marginRight: "0.4rem" }}
                            >
                                {word}
                            </motion.span>
                        ))}
                    </h1>
                    <motion.h2 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}>
                        A central vault for various kinds of minecraft maps.
                    </motion.h2>
                    <motion.h2 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}>
                        This site is powered by the user-community.
                    </motion.h2>

                    <motion.div className="interaction" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}>
                        <motion.input type="text" placeholder="Search for domains or keywords" />
                        <motion.button className="search-button">
                            Search
                        </motion.button>
                    </motion.div>
                </div>


                <motion.div className="other"
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.7 }}
                >
                    <DragLock />
                </motion.div>


            </motion.header>

            <section>
                <motion.div
                    className="maps-overview"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.6 }}
                >
                    <motion.div className="maps-overview-header">
                        <motion.h1>Minecraft Maps</motion.h1>
                        <motion.h2>Browse and download incredible maps created by our community</motion.h2>
                    </motion.div>

                    <motion.table className="maps-table">
                        <thead>
                            <tr>
                                <th>Preview</th>
                                <th>Map Name</th>
                                <th>Upload Date</th>
                                <th>Downloads</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {maps.map((map, index) => (
                                <motion.tr
                                    key={index}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: 1.8 + index * 0.2 }}
                                >
                                    <td className='map-thumbnail'>
                                        <motion.img src={map.preview} alt="" whileHover={{ scale: 1.05 }} />
                                    </td>
                                    <td>{map.name}</td>
                                    <td>{map.uploadDate}</td>
                                    <td>{map.downloads.toLocaleString()}</td>
                                    <td className="actions">
                                        <motion.button
                                            className="download"

                                        >
                                            Download
                                        </motion.button>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </motion.table>
                </motion.div>
            </section>

            <section className="request" id="request">
                <motion.div
                    className="request-map"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: 0.3 }}
                >
                    <motion.div className="request-map-header">
                        <motion.h1>Request a map</motion.h1>
                        <motion.h2>Fill out the form below to request a server for the archive.</motion.h2>
                    </motion.div>

                    <motion.div className="content">
                        <motion.form className="map" onSubmit={handleSubmit}>
                            <motion.input type="text" name="Server IP" placeholder='Server IP' required />
                            <motion.input type="text" name="Gamemode" placeholder='Optional: Gamemode (Like: BedWars or Lobby)' />

                            <motion.div className="captcha">
                                <motion.div>
                                    <motion.div style={{
                                        background: '#000000ff',
                                        fontWeight: 'bold',
                                        fontSize: '1.2rem',
                                        userSelect: 'none'
                                    }}>
                                        {captcha}
                                    </motion.div>
                                    {/* <button type="button" onClick={() => setCaptcha(generateCaptcha())} style={{ marginLeft: '0.5rem' }}>
                                    Refresh
                                </button> */}
                                </motion.div>

                                <motion.input
                                    type="text"
                                    placeholder="Enter captcha"
                                    value={captchaInput}
                                    onChange={(e) => setCaptchaInput(e.target.value)}
                                    required
                                />
                            </motion.div>
                            {/* {captchaError && <p style={{ color: 'red' }}>{captchaError}</p>} */}

                            <motion.button type="submit">Submit your request</motion.button>
                        </motion.form>

                        <motion.div className="other">
                            <motion.div className="request-map-header">
                                <Icon icon='bytesize:lightning' />
                                <h1>Request Guidelines</h1>
                            </motion.div>

                            <motion.ul>
                                <motion.li>
                                    <div className="dot"></div>
                                    <p>Ensure the server is available to join at the current state. No whitelist should be enabled.</p>
                                </motion.li>
                                <motion.li>
                                    <div className="dot"></div>
                                    <p>If you want to download a specific gamemode's map, enter it at the optional field.</p>
                                </motion.li>
                                <motion.li>
                                    <div className="dot"></div>
                                    <p>Ensure the version of the server is between 1.8 and 1.21.8</p>
                                </motion.li>
                            </motion.ul>
                        </motion.div>
                    </motion.div>
                </motion.div>
            </section>
        </motion.div>
    );
}

export default HomePage;
