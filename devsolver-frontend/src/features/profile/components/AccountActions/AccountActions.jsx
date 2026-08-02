import "./AccountActions.css";

const actions = [

  {
    title: "Edit Profile",
    description: "Update your personal information.",
    icon: "✏️",
  },

  {
    title: "Change Password",
    description: "Keep your account secure.",
    icon: "🔒",
  },

  {
    title: "Upload Profile Picture",
    description: "Choose a new avatar.",
    icon: "📷",
  },

  {
    title: "Logout",
    description: "Sign out of DevSolver.",
    icon: "🚪",
    danger: true,
  },

];

const AccountActions = () => {

  return (

    <section className="account-actions">

      <h2>Account Settings</h2>

      <p>
        Manage your DevSolver account.
      </p>

      <div className="actions-list">

        {actions.map((action) => (

          <button
            key={action.title}
            className={`action-card ${
              action.danger ? "danger" : ""
            }`}
          >

            <div className="action-left">

              <span className="action-icon">
                {action.icon}
              </span>

              <div>

                <h3>{action.title}</h3>

                <p>{action.description}</p>

              </div>

            </div>

            <span className="action-arrow">
              →
            </span>

          </button>

        ))}

      </div>

    </section>

  );

};

export default AccountActions;