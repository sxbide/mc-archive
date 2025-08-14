"use client"

import "./HomePage.css"

import { motion } from "motion/react"
import { Icon } from "@iconify/react"
import { useState } from "react"

import DragLock from "../../components/DragLock/DragLock.tsx"

function HomePage() {
  const [captcha, setCaptcha] = useState("")
  const [captchaInput, setCaptchaInput] = useState("")
  const [captchaError, setCaptchaError] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState("")
  const [fullscreenImage, setFullscreenImage] = useState(null)
  const mapsPerPage = 4

  const generateCaptcha = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
    let result = ""
    for (let i = 0; i < 5; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return result
  }

  if (!captcha) setCaptcha(generateCaptcha())

  const handleSubmit = (e) => {
    e.preventDefault()
    if (captchaInput.trim().toUpperCase() !== captcha) {
      setCaptchaError("Captcha is incorrect")
      setCaptcha(generateCaptcha())
      setCaptchaInput("")
      return
    }
    setCaptchaError("")
    alert("Form submitted successfully!")
  }

  const openFullscreenImage = (imageUrl, mapName) => {
    setFullscreenImage({ url: imageUrl, name: mapName })
  }

  const closeFullscreenImage = () => {
    setFullscreenImage(null)
  }

  const maps = [
    {
      name: "ClayMC.net - Lobby",
      version: "v2.1.0",
      creator: "CityBuilder",
      category: "Creative",
      uploadDate: "2025-08-14",
      size: "512.12 MB",
      downloads: 5421,
      keywords: ["claymc", "lobby", "creative", "spawn"],
      preview:
        "https://cdn.discordapp.com/attachments/1226177563429175316/1389677252505239612/image.png?ex=689ed68b&is=689d850b&hm=9205851fec99ae6982034e947c666576d78307c86a13e31ce5ea23acf51ffd9b&",
    },
    {
      name: "Hypixel SkyWars Map",
      version: "v1.5.2",
      creator: "MapMaster",
      category: "PvP",
      uploadDate: "2025-08-13",
      size: "256.45 MB",
      downloads: 3892,
      keywords: ["hypixel", "skywars", "pvp", "battle"],
      preview:
        "https://cdn.discordapp.com/attachments/1226177563429175316/1389677252505239612/image.png?ex=689ed68b&is=689d850b&hm=9205851fec99ae6982034e947c666576d78307c86a13e31ce5ea23acf51ffd9b&",
    },
    {
      name: "Medieval Castle Build",
      version: "v3.0.1",
      creator: "ArchitectPro",
      category: "Building",
      uploadDate: "2025-08-12",
      size: "1.2 GB",
      downloads: 7234,
      keywords: ["medieval", "castle", "building", "architecture"],
      preview:
        "https://cdn.discordapp.com/attachments/1226177563429175316/1389677252505239612/image.png?ex=689ed68b&is=689d850b&hm=9205851fec99ae6982034e947c666576d78307c86a13e31ce5ea23acf51ffd9b&",
    },
    {
      name: "Survival Island Adventure",
      version: "v2.3.0",
      creator: "IslandBuilder",
      category: "Survival",
      uploadDate: "2025-08-11",
      size: "789.33 MB",
      downloads: 4567,
      keywords: ["survival", "island", "adventure", "tropical"],
      preview:
        "https://cdn.discordapp.com/attachments/1226177563429175316/1389677252505239612/image.png?ex=689ed68b&is=689d850b&hm=9205851fec99ae6982034e947c666576d78307c86a13e31ce5ea23acf51ffd9b&",
    },
    {
      name: "Parkour Challenge Hub",
      version: "v1.8.4",
      creator: "ParkourKing",
      category: "Parkour",
      uploadDate: "2025-08-10",
      size: "345.67 MB",
      downloads: 2891,
      keywords: ["parkour", "challenge", "jumping", "skill"],
      preview:
        "https://cdn.discordapp.com/attachments/1226177563429175316/1389677252505239612/image.png?ex=689ed68b&is=689d850b&hm=9205851fec99ae6982034e947c666576d78307c86a13e31ce5ea23acf51ffd9b&",
    },
    {
      name: "Modern City Downtown",
      version: "v4.1.2",
      creator: "UrbanPlanner",
      category: "City",
      uploadDate: "2025-08-09",
      size: "2.1 GB",
      downloads: 8765,
      keywords: ["modern", "city", "urban", "downtown"],
      preview:
        "https://cdn.discordapp.com/attachments/1226177563429175316/1389677252505239612/image.png?ex=689ed68b&is=689d850b&hm=9205851fec99ae6982034e947c666576d78307c86a13e31ce5ea23acf51ffd9b&",
    },
    {
      name: "Fantasy RPG Dungeon",
      version: "v2.7.1",
      creator: "DungeonMaster",
      category: "RPG",
      uploadDate: "2025-08-08",
      size: "567.89 MB",
      downloads: 6543,
      keywords: ["fantasy", "rpg", "dungeon", "adventure"],
      preview:
        "https://cdn.discordapp.com/attachments/1226177563429175316/1389677252505239612/image.png?ex=689ed68b&is=689d850b&hm=9205851fec99ae6982034e947c666576d78307c86a13e31ce5ea23acf51ffd9b&",
    },
    {
      name: "Space Station Alpha",
      version: "v1.9.3",
      creator: "SpaceBuilder",
      category: "Sci-Fi",
      uploadDate: "2025-08-07",
      size: "432.11 MB",
      downloads: 3456,
      keywords: ["space", "station", "sci-fi", "futuristic"],
      preview:
        "https://cdn.discordapp.com/attachments/1226177563429175316/1389677252505239612/image.png?ex=689ed68b&is=689d850b&hm=9205851fec99ae6982034e947c666576d78307c86a13e31ce5ea23acf51ffd9b&",
    },
    {
      name: "Tropical Resort Paradise",
      version: "v3.2.5",
      creator: "TropicalDev",
      category: "Resort",
      uploadDate: "2025-08-06",
      size: "1.5 GB",
      downloads: 5678,
      keywords: ["tropical", "resort", "paradise", "vacation"],
      preview:
        "https://cdn.discordapp.com/attachments/1226177563429175316/1389677252505239612/image.png?ex=689ed68b&is=689d850b&hm=9205851fec99ae6982034e947c666576d78307c86a13e31ce5ea23acf51ffd9b&",
    },
    {
      name: "Underground Mine Complex",
      version: "v2.4.7",
      creator: "MineArchitect",
      category: "Industrial",
      uploadDate: "2025-08-05",
      size: "678.90 MB",
      downloads: 4321,
      keywords: ["underground", "mine", "industrial", "complex"],
      preview:
        "https://cdn.discordapp.com/attachments/1226177563429175316/1389677252505239612/image.png?ex=689ed68b&is=689d850b&hm=9205851fec99ae6982034e947c666576d78307c86a13e31ce5ea23acf51ffd9b&",
    },
  ]

  const filteredMaps = maps.filter((map) => {
    if (!searchTerm) return true
    const searchLower = searchTerm.toLowerCase()
    return (
      map.name.toLowerCase().includes(searchLower) ||
      map.creator.toLowerCase().includes(searchLower) ||
      map.category.toLowerCase().includes(searchLower) ||
      map.keywords.some((keyword) => keyword.toLowerCase().includes(searchLower))
    )
  })

  const totalPages = Math.ceil(filteredMaps.length / mapsPerPage)
  const startIndex = (currentPage - 1) * mapsPerPage
  const endIndex = startIndex + mapsPerPage
  const currentMaps = filteredMaps.slice(startIndex, endIndex)

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value)
    setCurrentPage(1)
  }

  const goToPage = (page) => {
    setCurrentPage(page)
  }

  const goToPrevious = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1))
  }

  const goToNext = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
  }

  const title = "Welcome to the mc-archive"

  const wordVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.4,
        type: "bounce",
        stiffness: 400,
        damping: 15,
      },
    }),
  }

  return (
    <motion.div className="homepage" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <motion.div
        className="background"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 0.1, y: 0 }}
        transition={{ duration: 2 }}
      ></motion.div>

      <motion.header
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="home-header"
      >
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
        </div>

        <motion.div
          className="other"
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

            <motion.div
              className="interaction"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4 }}
            >
              <motion.input
                type="text"
                placeholder="Search for domains or keywords"
                value={searchTerm}
                onChange={handleSearchChange}
              />
              <motion.button className="search-button">Search</motion.button>
            </motion.div>
          </motion.div>

          <motion.table className="maps-table">
            <thead>
              <tr>
                <th>Preview</th>
                <th className="hide-on-small">Map Name</th>
                <th className="hide-on-small">Upload Date</th>
                <th className="hide-on-small">Downloads</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {currentMaps.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ textAlign: "center", padding: "2rem" }}>
                    <span
                      className="mdi mdi-cross-circle-outline"
                      style={{ fontSize: "2rem", color: "#888" }}
                    ></span>
                  </td>
                </tr>
              ) : (
                currentMaps.map((map, index) => (
                  <tr key={startIndex + index}>
                    <td className="map-thumbnail">
                      <motion.img
                        src={map.preview}
                        alt={`Preview of ${map.name}`}
                        whileHover={{ scale: 1.05 }}
                        onClick={() => openFullscreenImage(map.preview, map.name)}
                        style={{ cursor: "pointer" }}
                      />
                    </td>
                    <td className="hide-on-small">{map.name}</td>
                    <td className="hide-on-small">{map.uploadDate}</td>
                    <td className="hide-on-small">{map.downloads.toLocaleString()}</td>
                    <td className="actions">
                      <motion.button className="download">Download</motion.button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>

          </motion.table>

          {totalPages > 0 && (
            <motion.div
              className="pagination"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.2 }}
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "0.5rem",
                marginTop: "2rem",
                padding: "1rem",
              }}
            >
              <motion.button
                onClick={goToPrevious}
                disabled={currentPage === 1}
                whileHover={{ scale: currentPage === 1 ? 1 : 1.05 }}
                whileTap={{ scale: currentPage === 1 ? 1 : 0.95 }}
                style={{
                  padding: "0.5rem 1rem",
                  border: "1px solid #374151",
                  borderRadius: "0.375rem",
                  backgroundColor: currentPage === 1 ? "#000000ff" : "#000000ff",
                  color: currentPage === 1 ? "#6b7280" : "#f9fafb",
                  cursor: currentPage === 1 ? "not-allowed" : "pointer",
                  fontSize: "0.875rem",
                  fontWeight: "500",
                  transition: "all 0.2s",
                }}
              >
                Previous
              </motion.button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <motion.button
                  key={page}
                  onClick={() => goToPage(page)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    padding: "0.5rem 0.75rem",
                    border: "1px solid #374151",
                    borderRadius: "0.375rem",
                    backgroundColor: currentPage === page ? "#ffffffff" : "#000000ff",
                    color: currentPage === page ? "#000000ff" : "#f9fafb",
                    cursor: "pointer",
                    fontSize: "0.875rem",
                    fontWeight: "500",
                    minWidth: "2.5rem",
                    transition: "all 0.2s",
                  }}
                >
                  {page}
                </motion.button>
              ))}

              <motion.button
                onClick={goToNext}
                disabled={currentPage === totalPages}
                whileHover={{ scale: currentPage === totalPages ? 1 : 1.05 }}
                whileTap={{ scale: currentPage === totalPages ? 1 : 0.95 }}
                style={{
                  padding: "0.5rem 1rem",
                  border: "1px solid #374151",
                  borderRadius: "0.375rem",
                  backgroundColor: currentPage === totalPages ? "#000000ff" : "#000000ff",
                  color: currentPage === totalPages ? "#6b7280" : "#f9fafb",
                  cursor: currentPage === totalPages ? "not-allowed" : "pointer",
                  fontSize: "0.875rem",
                  fontWeight: "500",
                  transition: "all 0.2s",
                }}
              >
                Next
              </motion.button>
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.4 }}
            style={{
              textAlign: "center",
              marginTop: "1rem",
              color: "#9ca3af",
              fontSize: "0.875rem",
            }}
          >
            {filteredMaps.length > 0 ? (
              <>
                Showing {startIndex + 1}-{Math.min(endIndex, filteredMaps.length)} of {filteredMaps.length} maps
                {searchTerm && ` (filtered from ${maps.length} total)`}
              </>
            ) : searchTerm ? (
              `No maps found matching "${searchTerm}"`
            ) : (
              "No maps available"
            )}
          </motion.div>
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
              <motion.input type="text" name="Server IP" placeholder="Server IP" required />
              <motion.input type="text" name="Gamemode" placeholder="Optional: Gamemode (Like: BedWars or Lobby)" />

              <motion.div className="captcha">
                <motion.div>
                  <motion.div
                    style={{
                      background: "#000000ff",
                      fontWeight: "bold",
                      fontSize: "1.2rem",
                      userSelect: "none",
                    }}
                  >
                    {captcha}
                  </motion.div>
                </motion.div>

                <motion.input
                  type="text"
                  placeholder="Enter captcha"
                  value={captchaInput}
                  onChange={(e) => setCaptchaInput(e.target.value)}
                  required
                />
              </motion.div>

              <motion.button type="submit">Submit your request</motion.button>
            </motion.form>

            <motion.div className="other">
              <motion.div className="request-map-header">
                <Icon icon="bytesize:lightning" />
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

      {fullscreenImage && (
        <motion.div
          className="fullscreen-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeFullscreenImage}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.9)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            cursor: "pointer",
            padding: "2rem",
          }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              position: "relative",
              maxWidth: "90vw",
              maxHeight: "90vh",
              cursor: "default",
            }}
          >
            <motion.button
              onClick={closeFullscreenImage}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              style={{
                position: "absolute",
                top: "-10px",
                right: "-10px",
                background: "rgba(255, 255, 255, 0.9)",
                border: "none",
                borderRadius: "16px",
                width: "40px",
                height: "40px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                fontSize: "20px",
                fontWeight: "bold",
                color: "#000",
                zIndex: 1001,
                boxShadow: "0 2px 10px rgba(0, 0, 0, 0.3)",
              }}
            >
              ×
            </motion.button>

            <motion.img
              src={fullscreenImage.url}
              alt={`Fullscreen preview of ${fullscreenImage.name}`}
              style={{
                maxWidth: "100%",
                height: "800px",
                objectFit: "contain",
                borderRadius: "8px",
                boxShadow: "0 10px 30px rgba(0, 0, 0, 0.5)",
              }}
            />

          </motion.div>
        </motion.div>
      )}
    </motion.div>
  )
}

export default HomePage
