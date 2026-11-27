export default class User {
  constructor({ id, userInfos, score, todayScore, keyData }) {
    this.id = id;
    this.userInfos = userInfos;
    this.score = score ?? todayScore;
    this.keyData = keyData;
  }
}
