import './user-card.js';
import { users } from './users.js';

const userList = document.querySelector('#user-list');
const followCount = document.querySelector('#follow-count');

function updateFollowCount() {
  // TODO: Count followed cards and update followCount.
  const followedCards = userList.querySelectorAll('user-card[followed]');
  followCount.textContent = `Following ${followedCards.length} user${followedCards.length === 1 ? '' : 's'}`;
}

function renderUser(user) {
  // Create a <user-card>.
  const card = document.createElement('user-card');
  // Set the user property with the user object.
  card.user = user;
  // Append the card to userList.
  userList.append(card); // put it in the DOM and the browser will call connectedCallback() for this instance of the UserCard custom element.
}

userList.addEventListener('follow-change', (event) => {
  // TODO: Update the follow count when a card dispatches follow-change.
  console.log('follow-change', event.detail);
  updateFollowCount();
});

users.forEach(renderUser);
// Auto-follow the first user in our list (you can remove this later if you want)
userList.querySelector('user-card')?.follow();
updateFollowCount();
