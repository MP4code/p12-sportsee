import activities from "../mocks/activity";
import users from "../mocks/user";
import performances from "../mocks/kindActivity";
import averageSessions from "../mocks/averageSessions";

import User from "../models/User";
import Activity from "../models/Activity";
import Performance from "../models/Performance";
import AverageSessions from "../models/AverageSessions";

const API_URL = "http://localhost:3000";

/**
 * Récupère les données d'une route de l'API SportSee.
 * @param {string} path - Le chemin de la route.
 * @returns {Promise<Object>} Les données renvoyées par l'API.
 */
const fetchData = async (path) => {
  const response = await fetch(`${API_URL}${path}`);

  if (!response.ok) {
    throw new Error("Impossible de charger les données du profil.");
  }

  const result = await response.json();
  return result.data;
};

const createDashboard = ({
  userData,
  activityData,
  performanceData,
  averageSessionsData,
}) => {
  if (
    [userData, activityData, performanceData, averageSessionsData].some(
      (data) => data == null,
    )
  ) {
    throw new Error("Données introuvables pour cet utilisateur.");
  }

  const user = new User(userData);

  return {
    user,
    activity: new Activity(activityData),
    performance: new Performance(performanceData),
    averageSessions: new AverageSessions(averageSessionsData),
    score: user.score,
    nutriments: user.keyData,
  };
};

/**
 * Charge les données du tableau de bord depuis les mocks ou l'API.
 * @param {number|string} userId - L'identifiant de l'utilisateur.
 * @param {boolean} useMocks - Utilise les mocks si la valeur est true sinon utilise l'API.
 * @returns {Promise<Object>} Le tableau de bord construit avec les quatre modèles.
 */
export const getDashboard = async (userId, useMocks) => {
  const id = Number(userId);

  if (useMocks) {
    return createDashboard({
      userData: users.find((user) => user.id === id),
      activityData: activities.find((activity) => activity.userId === id),
      performanceData: performances.find(
        (performance) => performance.userId === id,
      ),
      averageSessionsData: averageSessions.find((item) => item.userId === id),
    });
  }

  const [userData, activityData, performanceData, averageSessionsData] =
    await Promise.all([
      fetchData(`/user/${id}`),
      fetchData(`/user/${id}/activity`),
      fetchData(`/user/${id}/performance`),
      fetchData(`/user/${id}/average-sessions`),
    ]);

  return createDashboard({
    userData,
    activityData,
    performanceData,
    averageSessionsData,
  });
};
