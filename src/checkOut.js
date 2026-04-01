import React from "react";

function CheckOut({ fbUser }) {
  return (
    <div style={{ padding: "20px", maxWidth: "700px", margin: "0 auto" }}>
      <div className="card" style={{ maxWidth: "500px" }}>
        <div className="card-header" style={{ backgroundColor: "#f5f5f5" }}>
          <h5 className="mb-0">Check Out</h5>
        </div>
        <div className="card-body">
          {fbUser ? (
            <React.Fragment>
              <p style={{ color: "#00bcd4" }}>
                {/* FB profile picture or placeholder silhouette */}
                {fbUser.picture?.data?.url ? (
                  <img
                    src={fbUser.picture.data.url}
                    alt="profile"
                    width="30"
                    style={{ borderRadius: "50%", marginRight: "8px" }}
                  />
                ) : (
                  <span style={{ marginRight: "8px" }}>🧍</span>
                )}
                <strong>Welcome Back {fbUser.name}!</strong>
              </p>
              <p style={{ fontSize: "14px", color: "#555" }}>Time to check out?</p>
            </React.Fragment>
          ) : (
            <p>Please sign in to continue.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default CheckOut;