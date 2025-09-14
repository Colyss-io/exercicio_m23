document.addEventListener('DOMContentLoaded', () => {
    // GitHub username to fetch (you can make this dynamic with an input field)
    const username = 'octocat'; // Change this to any GitHub username

    // Fetch user data from GitHub API
    fetch(`https://api.github.com/users/${username}`)
        .then(response => response.json())
        .then(data => {
            // Update profile information
            document.getElementById('avatar').src = data.avatar_url;
            document.getElementById('name').textContent = data.name;
            document.getElementById('username').textContent = `@${data.login}`;
            document.getElementById('repositories').textContent = data.public_repos;
            document.getElementById('followers').textContent = data.followers;
            document.getElementById('following').textContent = data.following;
            document.getElementById('profile-link').href = data.html_url;
        })
        .catch(error => {
            console.error('Error fetching data:', error);
            alert('Error loading profile data');
        });
});