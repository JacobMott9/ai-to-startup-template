// ============================================================
// app.js — what your site DOES.
// This static prototype stores demo accounts in this browser only.
// ============================================================

(function () {
  "use strict";

  const ACCOUNTS_KEY = "teematesDemoAccounts";
  const SESSION_KEY = "teematesDemoSession";

  document.title = STARTUP.name;
  document.getElementById("brand-name").textContent = STARTUP.name;
  document.getElementById("tagline").textContent = STARTUP.tagline;
  document.getElementById("pitch").textContent = STARTUP.pitch;

  const loginForm = document.getElementById("login-form");
  const loginFormPanel = document.getElementById("login-form-panel");
  const accountCreatedPanel = document.getElementById("account-created-panel");
  const loggedInPanel = document.getElementById("logged-in-panel");
  const loggedInName = document.getElementById("logged-in-name");
  const accountPhoto = document.querySelector(".account-photo");
  const loginLink = document.getElementById("login-link");
  const logoutButton = document.getElementById("logout-button");
  const authHeading = document.getElementById("auth-heading");
  const authMessage = document.getElementById("auth-message");
  const authSubmit = document.getElementById("auth-submit");
  const authModeToggle = document.getElementById("auth-mode-toggle");
  const authSwitch = document.getElementById("auth-switch");
  const signupProgress = document.getElementById("signup-progress");
  const signupNavigation = document.getElementById("signup-navigation");
  const signupNextButton = document.getElementById("signup-next");
  const signupBackButton = document.getElementById("signup-back");
  const signupStepPanels = [
    document.getElementById("signup-step-1"),
    document.getElementById("signup-step-2"),
    document.getElementById("signup-step-3")
  ];
  const displayNameInput = document.getElementById("display-name");
  const accountLocationInput = document.getElementById("account-location");
  const membershipPlanSelect = document.getElementById("membership-plan");
  const signupEmailInput = document.getElementById("login-email");
  const signupPasswordInput = document.getElementById("login-password");
  const confirmPasswordInput = document.getElementById("confirm-password");
  const loginEmailField = document.getElementById("login-email-field");
  const loginPasswordField = document.getElementById("login-password-field");
  const loginEmailInput = document.getElementById("login-email-existing");
  const loginPasswordInput = document.getElementById("login-password-existing");
  const accountCreatedSummary = document.getElementById("account-created-summary");
  const goToSignInButton = document.getElementById("go-to-sign-in");
  const membershipSummary = document.getElementById("membership-summary");
  const profileLocationForm = document.getElementById("profile-location-form");
  const profileLocationInput = document.getElementById("profile-location");
  const profileMessage = document.getElementById("profile-message");
  const rewardSummary = document.getElementById("reward-summary");
  const redeemRewardButton = document.getElementById("redeem-reward");
  const locationMatchSummary = document.getElementById("location-match-summary");
  const roundFeedback = document.getElementById("round-feedback");
  const matchCount = document.getElementById("match-count");
  const searchBox = document.getElementById("search-box");
  const grid = document.getElementById("listing-grid");
  const emptyMessage = document.getElementById("empty-message");

  let authMode = "login";
  let signupStep = 1;
  let signupComplete = false;
  let createdAccountEmail = "";
  let activeAccount = null;

  function showAuthMessage(message) {
    authMessage.textContent = message;
    authMessage.hidden = false;
  }

  function clearAuthMessage() {
    authMessage.textContent = "";
    authMessage.hidden = true;
  }

  function readAccounts() {
    const saved = localStorage.getItem(ACCOUNTS_KEY);
    if (saved === null) {
      return [];
    }
    const accounts = JSON.parse(saved);
    if (!Array.isArray(accounts)) {
      throw new Error("Saved demo account data is invalid.");
    }
    return accounts;
  }

  function hashPassword(password, salt) {
    if (!window.crypto || !window.crypto.subtle) {
      throw new Error("Password hashing is unavailable. Open this site using HTTPS or localhost.");
    }
    const input = new TextEncoder().encode(salt + ":" + password);
    return window.crypto.subtle.digest("SHA-256", input).then(function (digest) {
      return Array.from(new Uint8Array(digest), function (byte) {
        return byte.toString(16).padStart(2, "0");
      }).join("");
    });
  }

  function makeSalt() {
    const bytes = window.crypto.getRandomValues(new Uint8Array(16));
    return Array.from(bytes, function (byte) {
      return byte.toString(16).padStart(2, "0");
    }).join("");
  }

  function getMembershipPlan(planId) {
    return MEMBERSHIP_PLANS.find(function (plan) {
      return plan.id === planId;
    }) || MEMBERSHIP_PLANS[0];
  }

  MEMBERSHIP_PLANS.forEach(function (plan) {
    const option = document.createElement("option");
    option.value = plan.id;
    option.textContent = plan.name + " — $" + plan.monthlyFee + "/month";
    membershipPlanSelect.append(option);
  });
  const membershipPlaceholder = document.createElement("option");
  membershipPlaceholder.value = "";
  membershipPlaceholder.textContent = "Select a membership plan";
  membershipPlaceholder.disabled = true;
  membershipPlaceholder.selected = true;
  membershipPlanSelect.insertBefore(membershipPlaceholder, membershipPlanSelect.firstChild);

  function updateLoginStatus() {
    let account = null;
    try {
      const email = localStorage.getItem(SESSION_KEY);
      if (email) {
        account = readAccounts().find(function (savedAccount) {
          return savedAccount.email === email;
        }) || null;
      }
    } catch (error) {
      showAuthMessage("Could not read demo account data from this browser. " + error.message);
    }

    activeAccount = account;
    if (account) {
      signupComplete = false;
    }
    loginFormPanel.hidden = Boolean(account) || signupComplete;
    accountCreatedPanel.hidden = Boolean(account) || !signupComplete;
    loggedInPanel.hidden = !account;
    loginLink.textContent = account ? "Account" : "Login";

    if (account) {
      loggedInName.textContent = account.name;
      accountPhoto.src = account.photo || "assets/jordan.svg";
      accountPhoto.alt = account.name + " profile illustration";
      const plan = getMembershipPlan(account.membershipPlan);
      membershipSummary.textContent =
        "Membership: " + plan.name + " — $" + plan.monthlyFee + "/month (demo plan).";
      profileLocationInput.value = account.location || "";
      const points = Number(account.points) || 0;
      const rewardMonths = Number(account.rewardMonths) || 0;
      rewardSummary.textContent = points + " points · " + rewardMonths +
        " Fairway reward month(s) available. Earn 10 points each time you record a completed round.";
      redeemRewardButton.disabled = points < 100;
    }
  }

  function setAuthMode(mode) {
    if (mode === "register" && authMode !== "register") {
      signupStep = 1;
    }
    authMode = mode;
    const isRegistering = mode === "register";
    const stepTitles = ["Your profile", "Membership", "Login details"];
    authHeading.textContent = isRegistering
      ? ["Create your TeeMates account", "Choose your membership", "Set up your login"][signupStep - 1]
      : "Sign in to TeeMates";
    signupProgress.hidden = !isRegistering;
    signupProgress.textContent = isRegistering
      ? "Step " + signupStep + " of 3: " + stepTitles[signupStep - 1]
      : "";
    signupNavigation.hidden = !isRegistering;
    signupBackButton.hidden = !isRegistering || signupStep === 1;
    signupNextButton.hidden = !isRegistering || signupStep === 3;
    authSubmit.hidden = isRegistering && signupStep !== 3;
    authSubmit.textContent = isRegistering ? "Create account" : "Sign in";
    signupStepPanels.forEach(function (panel, index) {
      panel.hidden = !isRegistering || index + 1 !== signupStep;
    });
    displayNameInput.required = isRegistering && signupStep === 1;
    displayNameInput.disabled = !isRegistering || signupStep !== 1;
    accountLocationInput.required = isRegistering && signupStep === 1;
    accountLocationInput.disabled = !isRegistering || signupStep !== 1;
    membershipPlanSelect.required = isRegistering && signupStep === 2;
    membershipPlanSelect.disabled = !isRegistering || signupStep !== 2;
    signupEmailInput.required = isRegistering && signupStep === 3;
    signupEmailInput.disabled = !isRegistering || signupStep !== 3;
    signupPasswordInput.required = isRegistering && signupStep === 3;
    signupPasswordInput.disabled = !isRegistering || signupStep !== 3;
    confirmPasswordInput.required = isRegistering && signupStep === 3;
    confirmPasswordInput.disabled = !isRegistering || signupStep !== 3;
    loginEmailField.hidden = isRegistering;
    loginEmailInput.required = !isRegistering;
    loginEmailInput.disabled = isRegistering;
    loginPasswordField.hidden = isRegistering;
    loginPasswordInput.required = !isRegistering;
    loginPasswordInput.disabled = isRegistering;
    signupPasswordInput.autocomplete = "new-password";
    loginPasswordInput.autocomplete = "current-password";
    authSwitch.firstChild.textContent = isRegistering ? "Already have an account? " : "New to TeeMates? ";
    authModeToggle.textContent = isRegistering ? "Sign in" : "Create an account";
    clearAuthMessage();
  }

  authModeToggle.addEventListener("click", function () {
    setAuthMode(authMode === "login" ? "register" : "login");
  });

  signupNextButton.addEventListener("click", function () {
    clearAuthMessage();
    if (signupStep === 1) {
      if (!displayNameInput.value.trim()) {
        showAuthMessage("Enter a display name to continue.");
        displayNameInput.focus();
        return;
      }
      if (!accountLocationInput.value.trim()) {
        showAuthMessage("Enter your city or town to continue.");
        accountLocationInput.focus();
        return;
      }
      if (!displayNameInput.reportValidity() || !accountLocationInput.reportValidity()) {
        return;
      }
    } else if (!membershipPlanSelect.value) {
      showAuthMessage("Choose a membership plan to continue.");
      membershipPlanSelect.focus();
      return;
    } else if (!membershipPlanSelect.reportValidity()) {
      return;
    }
    signupStep += 1;
    setAuthMode("register");
  });

  signupBackButton.addEventListener("click", function () {
    if (signupStep > 1) {
      signupStep -= 1;
      setAuthMode("register");
    }
  });

  goToSignInButton.addEventListener("click", function () {
    signupComplete = false;
    loginForm.reset();
    loginEmailInput.value = createdAccountEmail;
    setAuthMode("login");
    updateLoginStatus();
  });

  loginForm.addEventListener("invalid", function () {
    showAuthMessage("Please check the highlighted fields and try again.");
  }, true);

  loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    clearAuthMessage();
    if (authMode === "register" && signupStep !== 3) {
      signupNextButton.click();
      return;
    }

    const email = (authMode === "register" ? signupEmailInput.value : loginEmailInput.value)
      .trim().toLowerCase();
    const password = authMode === "register" ? signupPasswordInput.value : loginPasswordInput.value;

    try {
      const accounts = readAccounts();
      if (authMode === "register") {
        const name = displayNameInput.value.trim();
        const location = accountLocationInput.value.trim();
        if (accounts.some(function (account) { return account.email === email; })) {
          showAuthMessage("An account with that email already exists in this browser. Sign in instead.");
          return;
        }
        if (password !== confirmPasswordInput.value) {
          showAuthMessage("The passwords do not match.");
          return;
        }

        const salt = makeSalt();
        const passwordHash = await hashPassword(password, salt);
        const photo = LISTINGS[Math.floor(Math.random() * LISTINGS.length)].photo;
        accounts.push({
          name: name,
          email: email,
          salt: salt,
          passwordHash: passwordHash,
          location: location,
          photo: photo,
          membershipPlan: membershipPlanSelect.value,
          points: 0,
          rewardMonths: 0,
          roundsPlayed: []
        });
        localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));

        const plan = getMembershipPlan(membershipPlanSelect.value);
        createdAccountEmail = email;
        accountCreatedSummary.textContent = name + ", your " + plan.name +
          " membership ($" + plan.monthlyFee + "/month) is set up for " + location +
          ". No payment was taken. Continue to sign in with your new credentials.";
        signupComplete = true;
        loginForm.reset();
        updateLoginStatus();
        return;
      }

      const account = accounts.find(function (savedAccount) {
        return savedAccount.email === email;
      });
      if (!account) {
        showAuthMessage("No account found for that email in this browser. Create an account first.");
        return;
      }
      if (await hashPassword(password, account.salt) !== account.passwordHash) {
        showAuthMessage("That password is incorrect.");
        return;
      }

      localStorage.setItem(SESSION_KEY, email);
      loginForm.reset();
      updateLoginStatus();
      window.location.hash = "explore";
    } catch (error) {
      showAuthMessage("Could not complete sign-in. " + error.message);
    }
  });

  logoutButton.addEventListener("click", function () {
    try {
      localStorage.removeItem(SESSION_KEY);
      setAuthMode("login");
      updateLoginStatus();
    } catch (error) {
      showAuthMessage("Could not sign out. " + error.message);
    }
  });

  profileLocationForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const location = profileLocationInput.value.trim();
    if (!activeAccount || !location) {
      return;
    }
    try {
      updateCurrentAccount({ location: location });
      profileMessage.textContent = "Location updated. Partner matches now use " + location + ".";
      profileMessage.hidden = false;
      renderListings();
    } catch (error) {
      profileMessage.textContent = "Could not update your location. " + error.message;
      profileMessage.hidden = false;
    }
  });

  redeemRewardButton.addEventListener("click", function () {
    if (!activeAccount || (Number(activeAccount.points) || 0) < 100) {
      return;
    }
    try {
      updateCurrentAccount({
        points: (Number(activeAccount.points) || 0) - 100,
        rewardMonths: (Number(activeAccount.rewardMonths) || 0) + 1
      });
      profileMessage.textContent = "Redeemed 100 points for one Fairway reward month (demo only).";
      profileMessage.hidden = false;
    } catch (error) {
      profileMessage.textContent = "Could not redeem your reward. " + error.message;
      profileMessage.hidden = false;
    }
  });

  function updateCurrentAccount(changes) {
    if (!activeAccount) {
      throw new Error("Sign in to update your account.");
    }
    const accounts = readAccounts();
    const index = accounts.findIndex(function (account) {
      return account.email === activeAccount.email;
    });
    if (index === -1) {
      throw new Error("Your account was not found in this browser.");
    }
    accounts[index] = Object.assign({}, accounts[index], changes);
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
    updateLoginStatus();
  }

  function normalizeLocation(location) {
    return location.trim().toLocaleLowerCase();
  }

  function makeCard(item) {
    const card = document.createElement("article");
    card.className = "card";

    const photo = document.createElement("img");
    photo.className = "profile-photo";
    photo.src = item.photo;
    photo.alt = item.name + " profile illustration";

    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = item.category + " · " + item.location;

    const title = document.createElement("h2");
    title.textContent = item.name;

    const text = document.createElement("p");
    text.textContent = item.description;

    const playedButton = document.createElement("button");
    playedButton.type = "button";
    playedButton.className = "button secondary";
    const roundsPlayed = activeAccount && Array.isArray(activeAccount.roundsPlayed)
      ? activeAccount.roundsPlayed
      : [];
    const partnerRounds = roundsPlayed.filter(function (round) {
      return round.partnerId === item.id;
    }).length;
    playedButton.textContent = partnerRounds
      ? "Log another round with this golfer (+10 points)"
      : "Mark round played (+10 points)";
    playedButton.addEventListener("click", function () {
      markRoundPlayed(item);
    });

    card.append(photo, tag, title, text, playedButton);
    return card;
  }

  function markRoundPlayed(item) {
    if (!activeAccount) {
      return;
    }
    try {
      updateCurrentAccount({
        roundsPlayed: (Array.isArray(activeAccount.roundsPlayed) ? activeAccount.roundsPlayed : [])
          .concat({ partnerId: item.id, playedAt: new Date().toISOString() }),
        points: (Number(activeAccount.points) || 0) + 10
      });
      roundFeedback.textContent = "Round with " + item.name + " marked played. 10 demo reward points added.";
      renderListings();
    } catch (error) {
      roundFeedback.textContent = "Could not update rewards. " + error.message;
    }
  }

  function renderListings() {
    const query = searchBox.value.trim().toLowerCase();
    const location = activeAccount && activeAccount.location
      ? normalizeLocation(activeAccount.location)
      : "";
    locationMatchSummary.textContent = location
      ? "Showing golfers in " + activeAccount.location + ". Only same-city matches are shown."
      : "Sign in and add your city or town to see local matches.";
    const matches = LISTINGS.filter(function (item) {
      const text = (item.name + " " + item.category + " " + item.location + " " + item.description).toLowerCase();
      return location && normalizeLocation(item.location) === location && text.indexOf(query) !== -1;
    });
    grid.replaceChildren.apply(grid, matches.map(makeCard));
    emptyMessage.hidden = matches.length > 0;
    emptyMessage.textContent = location
      ? "No playing partners in " + activeAccount.location + " match your search."
      : "Add a city or town to your account to see matching golfers.";
    matchCount.textContent = matches.length +
      (matches.length === 1 ? " golfer in your area" : " golfers in your area");
  }

  searchBox.addEventListener("input", renderListings);

  function showView() {
    const requested = (window.location.hash || "#login").slice(1);
    const views = document.querySelectorAll("[data-view]");
    const exists = Array.prototype.some.call(views, function (view) {
      return view.id === requested;
    });
    let current = exists ? requested : "home";

    if (current === "explore" && !activeAccount) {
      current = "login";
      showAuthMessage("Sign in or create an account before exploring playing partners.");
    } else if (current === "explore" && !activeAccount.location) {
      current = "login";
      profileMessage.textContent = "Add your city or town to your account to find partners in the same location.";
      profileMessage.hidden = false;
    }
    if (current !== requested) {
      window.history.replaceState(null, "", "#" + current);
    }

    views.forEach(function (view) {
      view.hidden = view.id !== current;
    });
    document.querySelectorAll("nav a").forEach(function (link) {
      if (link.getAttribute("href") === "#" + current) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
    if (current === "explore") {
      renderListings();
    }
    window.scrollTo(0, 0);
  }

  setAuthMode("login");
  updateLoginStatus();
  window.addEventListener("hashchange", showView);
  renderListings();
  showView();
})();
