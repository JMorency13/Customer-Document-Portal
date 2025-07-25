import axios from 'axios';
import 'dotenv';
const OKTA_DOMAIN = process.env.OKTA_DOMAIN;
const OKTA_API_TOKEN = process.env.OKTA_API_TOKEN;

export async function getUserGroups(userId) {
    const resp = await axios.get(
        `https://${OKTA_DOMAIN}/api/v1/users/${userId}/groups`,
        { headers: { Authorization: `SSWS ${OKTA_API_TOKEN}` } }
    );
    return resp.data.map(g => g.profile.name);
}