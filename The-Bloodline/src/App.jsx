import { userdata } from "../Data/Userdata.js";
import { useState, useEffect } from "react";

import WrestleCard from "../Components/WrestleCard.jsx";
import Header from "../Components/Header.jsx";
import Footer from "../Components/Footer.jsx";

import "./App.css";

const App = () => {
  /* ==========================================
     WRESTLER STATE
     ========================================== */

  // Check whether wrestlers have already been saved
  // in the browser's localStorage.

  const [wrestlers, setWrestlers] = useState(() => {
    const savedWrestlers =
      localStorage.getItem("wrestlers");

    // If saved data exists, load it.

    if (savedWrestlers) {
      return JSON.parse(savedWrestlers);
    }

    // Otherwise, load the original userdata.js file.

    return userdata;
  });

  /* ==========================================
     SEARCH STATE
     ========================================== */

  // Stores whatever the user types into the search box.

  const [searchItem, setSearchItem] =
    useState("");

  /* ==========================================
     FILTER STATE
     ========================================== */

  // Stores the currently selected filter.

  const [filter, setFilter] =
    useState("All");

  /* ==========================================
     ADD WRESTLER FORM STATE
     ========================================== */

  // Stores all the information entered
  // into the Add Wrestler form.

  const [newWrestler, setNewWrestler] =
    useState({
      name: "",
      wrestlingName: "",
      moniker: "",
      socialMedia: "",
      champion: false,
      legend: false,
      image: ""
    });

  /* ==========================================
     EDITING STATE
     ========================================== */

  // Stores the ID of the wrestler
  // currently being edited.

  const [editingId, setEditingId] =
    useState(null);

  // Stores the temporary values
  // inside the Edit form.

  const [editedWrestler,
    setEditedWrestler] = useState({
    wrestlingName: "",
    moniker: ""
  });

  /* ==========================================
     SAVE TO LOCAL STORAGE
     ========================================== */

  // Every time wrestlers change,
  // save the new data.

  useEffect(() => {
    localStorage.setItem(
      "wrestlers",
      JSON.stringify(wrestlers)
    );
  }, [wrestlers]);

  /* ==========================================
     SEARCH AND FILTER LOGIC
     ========================================== */

  const filteredWrestlers =
    wrestlers.filter((wrestler) => {
      // Check whether the wrestler's name
      // matches the search text.

      const wrestlerMatch =
        wrestler.wrestlingName
          .toLowerCase()
          .includes(
            searchItem.toLowerCase()
          );

      // Show only champions.

      if (filter === "Champions") {
        return (
          wrestlerMatch &&
          wrestler.champion
        );
      }

      // Show everyone.

      return wrestlerMatch;
    });

  /* ==========================================
     ADD A WRESTLER
     ========================================== */

  const addWrestler = () => {
    // Create a new wrestler object.

    const wrestlerToAdd = {
      ...newWrestler,

      // Create a unique ID.

      id: Date.now()
    };

    // Add the wrestler to the array.

    setWrestlers([
      ...wrestlers,
      wrestlerToAdd
    ]);

    // Clear the form.

    setNewWrestler({
      name: "",
      wrestlingName: "",
      moniker: "",
      socialMedia: "",
      champion: false,
      legend: false,
      image: ""
    });
  };

  /* ==========================================
     DELETE A WRESTLER
     ========================================== */

  const deleteWrestler = (id) => {
    setWrestlers(
      wrestlers.filter(
        (wrestler) =>
          wrestler.id !== id
      )
    );
  };

  /* ==========================================
     OPEN THE EDIT FORM
     ========================================== */

  const editWrestler = (
    id,
    wrestlingName,
    moniker
  ) => {
    // Open the form.

    setEditingId(id);

    // Insert the current values.

    setEditedWrestler({
      wrestlingName,
      moniker
    });
  };

  /* ==========================================
     SAVE CHANGES
     ========================================== */

  const saveChanges = () => {
    const updatedWrestlers =
      wrestlers.map((wrestler) => {
        // Find the correct wrestler.

        if (
          wrestler.id === editingId
        ) {
          // Replace the old values.

          return {
            ...wrestler,

            wrestlingName:
              editedWrestler.wrestlingName,

            moniker:
              editedWrestler.moniker
          };
        }

        return wrestler;
      });

    // Update the state.

    setWrestlers(updatedWrestlers);

    // Close the form.

    setEditingId(null);
  };

  /* ==========================================
     TOGGLE CHAMPION STATUS
     ========================================== */

  const toggleChampion = (id) => {
    const updatedWrestlers =
      wrestlers.map((wrestler) => {
        if (wrestler.id === id) {
          return {
            ...wrestler,

            // Reverse true and false.

            champion:
              !wrestler.champion
          };
        }

        return wrestler;
      });

    setWrestlers(updatedWrestlers);
  };

  /* ==========================================
     JSX
     ========================================== */

  return (
    <div className="Dynasty">
      <Header />

      {/* SEARCH SECTION */}

      <div className="search-section">
        <input
          type="text"
          placeholder="Search for a wrestler..."
          value={searchItem}
          onChange={(e) =>
            setSearchItem(
              e.target.value
            )
          }
        />

        <button
          onClick={() =>
            setFilter("All")
          }
        >
          All
        </button>

        <button
          onClick={() =>
            setFilter(
              "Champions"
            )
          }
        >
          Champions
        </button>

        <h2>
          Total Wrestlers:
          {" "}
          {
            filteredWrestlers.length
          }
        </h2>
      </div>

      {/* EDIT FORM */}

      {editingId && (
        <div className="edit-form">
          <h2>
            Edit Wrestler
          </h2>

          <input
            type="text"
            value={
              editedWrestler.wrestlingName
            }
            onChange={(e) =>
              setEditedWrestler({
                ...editedWrestler,

                wrestlingName:
                  e.target.value
              })
            }
          />

          <input
            type="text"
            value={
              editedWrestler.moniker
            }
            onChange={(e) =>
              setEditedWrestler({
                ...editedWrestler,

                moniker:
                  e.target.value
              })
            }
          />

          <input
            type="text"
            placeholder="Paste the image here"
            value={
              editedWrestler.image
            }
            onChange={(e) =>
              setEditedWrestler({
                ...editedWrestler,

                image:
                  e.target.value
              })
            }
          />

          <input
            type="text"
            placeholder="Champion?"
            value={
              editedWrestler.champion
            }
            onChange={(e) =>
              setEditedWrestler({
                ...editedWrestler,

                champion:
                  e.target.value
              })
            }
          />

          <input
            type="text"
            placeholder="legend?"
            value={
              editedWrestler.legend
            }
            onChange={(e) =>
              setEditedWrestler({
                ...editedWrestler,

                legend:
                  e.target.value
              })
            }
          />

          <button
            onClick={
              saveChanges
            }
          >
            Save Changes
          </button>
        </div>
      )}

      {/* ADD WRESTLER FORM */}

      <div className="add-wrestler-form">
        <h2>
          Add a Wrestler
        </h2>

        <input
          type="text"
          placeholder="Wrestling Name"
          value={
            newWrestler.wrestlingName
          }
          onChange={(e) =>
            setNewWrestler({
              ...newWrestler,

              wrestlingName:
                e.target.value
            })
          }
        />

        <input
          type="text"
          placeholder="Moniker"
          value={
            newWrestler.moniker
          }
          onChange={(e) =>
            setNewWrestler({
              ...newWrestler,

              moniker:
                e.target.value
            })
          }
        />

        <input
          type="text"
          placeholder="Real Name"
          value={
            newWrestler.name
          }
          onChange={(e) =>
            setNewWrestler({
              ...newWrestler,

              name:
                e.target.value
            })
          }
        />

        <input
          type="text"
          placeholder="Instagram Link"
          value={
            newWrestler.socialMedia
          }
          onChange={(e) =>
            setNewWrestler({
              ...newWrestler,

              socialMedia:
                e.target.value
            })
          }
        />

        <input
          type="text"
          placeholder="Image URL"
          value={
            newWrestler.image
          }
          onChange={(e) =>
            setNewWrestler({
              ...newWrestler,

              image:
                e.target.value
            })
          }
        />

        <button
          onClick={addWrestler}
        >
          Add Wrestler
        </button>
      </div>

      {/* WRESTLER CARDS */}

      <div className="wrestler-grid">
        {filteredWrestlers.map(
          (wrestler) => (
            <WrestleCard
              key={wrestler.id}
              id={wrestler.id}
              name={
                wrestler.name
              }
              wrestlingName={
                wrestler.wrestlingName
              }
              moniker={
                wrestler.moniker
              }
              image={
                wrestler.image
              }
              socialMedia={
                wrestler.socialMedia
              }
              champion={
                wrestler.champion
              }
              legend={
                wrestler.legend
              }
              deleteWrestler={
                deleteWrestler
              }
              editWrestler={
                editWrestler
              }
              toggleChampion={
                toggleChampion
              }
            />
          )
        )}
      </div>

      <Footer />
    </div>
  );
};

export default App;