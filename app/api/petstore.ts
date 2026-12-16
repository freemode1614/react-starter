export enum PetStatus {
  available = "available",
  pending = "pending",
  sold = "sold",
}
export enum OrderStatus {
  approved = "approved",
  delivered = "delivered",
  placed = "placed",
}
export type Category = {
  id?: number;
  name?: string;
};
export type Pet = {
  id?: number;
  category?: Category;
  name: string;
  photoUrls: string[];
  tags?: Tag[];
  status?: PetStatus;
};
export type Tag = {
  id?: number;
  name?: string;
};
export type ApiResponse = {
  code?: number;
  type?: string;
  message?: string;
};
export type Order = {
  id?: number;
  petId?: number;
  quantity?: number;
  shipDate?: string;
  status?: OrderStatus;
  complete?: boolean;
};
export type User = {
  id?: number;
  username?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  password?: string;
  phone?: string;
  userStatus?: number;
};
export type AuthOptions = {
  [scheme: string]:
    | string
    | {
        username: string;
        password: string;
      };
};
export type RequestOptions = {
  signal?: AbortSignal;
  headers?: Record<string, string>;
  timeout?: number;
};
export type updatePetUsingPutResponses = {
  "400": unknown;
  "404": unknown;
  "405": unknown;
};
/** Update an existing pet
 * @param {AuthOptions} auth - Optional security credentials, keyed by scheme name
 * @param {RequestOptions} options - Optional abort signal, extra headers and timeout
 */
export async function updatePetUsingPut(
  req: Pet,
  auth?: AuthOptions,
  options?: RequestOptions,
) {
  return fetch(`https://petstore.swagger.io/v2/pet`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      ...(auth?.["petstore_auth"] != null
        ? { Authorization: `Bearer ${String(auth?.["petstore_auth"])}` }
        : {}),
      ...options?.headers,
    },
    signal: options?.signal
      ? options?.timeout
        ? AbortSignal.any([
            options?.signal,
            AbortSignal.timeout(options?.timeout),
          ])
        : options?.signal
      : options?.timeout
        ? AbortSignal.timeout(options?.timeout)
        : undefined,
    body: JSON.stringify(req),
  }).then(async (response) => (await response.json()) as unknown);
}
export type addPetUsingPostResponses = {
  "405": unknown;
};
/** Add a new pet to the store
 * @param {AuthOptions} auth - Optional security credentials, keyed by scheme name
 * @param {RequestOptions} options - Optional abort signal, extra headers and timeout
 */
export async function addPetUsingPost(
  req: Pet,
  auth?: AuthOptions,
  options?: RequestOptions,
) {
  return fetch(`https://petstore.swagger.io/v2/pet`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(auth?.["petstore_auth"] != null
        ? { Authorization: `Bearer ${String(auth?.["petstore_auth"])}` }
        : {}),
      ...options?.headers,
    },
    signal: options?.signal
      ? options?.timeout
        ? AbortSignal.any([
            options?.signal,
            AbortSignal.timeout(options?.timeout),
          ])
        : options?.signal
      : options?.timeout
        ? AbortSignal.timeout(options?.timeout)
        : undefined,
    body: JSON.stringify(req),
  }).then(async (response) => (await response.json()) as unknown);
}
export type findPetsByStatusUsingGetResponses = {
  "200": Pet[];
  "400": unknown;
};
/** Multiple status values can be provided with comma separated strings. Finds Pets by status
 * @param {string[]} status - [query] Status values that need to be considered for filter
 * @param {AuthOptions} auth - Optional security credentials, keyed by scheme name
 * @param {RequestOptions} options - Optional abort signal, extra headers and timeout
 */
export async function findPetsByStatusUsingGet(
  {
    status,
  }: {
    status: ("available" | "pending" | "sold")[];
  },
  auth?: AuthOptions,
  options?: RequestOptions,
) {
  return fetch(
    `https://petstore.swagger.io/v2/pet/findByStatus` +
      (() => {
        const q = new URLSearchParams();
        for (const v of status ?? []) {
          q.append("status", String(v));
        }
        const s = q.toString();
        return s ? `?${s}` : "";
      })(),
    {
      method: "GET",
      headers: {
        ...(auth?.["petstore_auth"] != null
          ? { Authorization: `Bearer ${String(auth?.["petstore_auth"])}` }
          : {}),
        ...options?.headers,
      },
      signal: options?.signal
        ? options?.timeout
          ? AbortSignal.any([
              options?.signal,
              AbortSignal.timeout(options?.timeout),
            ])
          : options?.signal
        : options?.timeout
          ? AbortSignal.timeout(options?.timeout)
          : undefined,
    },
  ).then(async (response) => (await response.json()) as Pet[]);
}
export type findPetsByTagsUsingGetResponses = {
  "200": Pet[];
  "400": unknown;
};
/** Multiple tags can be provided with comma separated strings. Use tag1, tag2, tag3 for testing.. Finds Pets by tags
 * @deprecated
 * @param {string[]} tags - [query] Tags to filter by
 * @param {AuthOptions} auth - Optional security credentials, keyed by scheme name
 * @param {RequestOptions} options - Optional abort signal, extra headers and timeout
 */
export async function findPetsByTagsUsingGet(
  {
    tags,
  }: {
    tags: string[];
  },
  auth?: AuthOptions,
  options?: RequestOptions,
) {
  return fetch(
    `https://petstore.swagger.io/v2/pet/findByTags` +
      (() => {
        const q = new URLSearchParams();
        for (const v of tags ?? []) {
          q.append("tags", String(v));
        }
        const s = q.toString();
        return s ? `?${s}` : "";
      })(),
    {
      method: "GET",
      headers: {
        ...(auth?.["petstore_auth"] != null
          ? { Authorization: `Bearer ${String(auth?.["petstore_auth"])}` }
          : {}),
        ...options?.headers,
      },
      signal: options?.signal
        ? options?.timeout
          ? AbortSignal.any([
              options?.signal,
              AbortSignal.timeout(options?.timeout),
            ])
          : options?.signal
        : options?.timeout
          ? AbortSignal.timeout(options?.timeout)
          : undefined,
    },
  ).then(async (response) => (await response.json()) as Pet[]);
}
export type getPetByIdUsingGetResponses = {
  "200": Pet;
  "400": unknown;
  "404": unknown;
};
/** Returns a single pet. Find pet by ID
 * @param {number} petId - [path] ID of pet to return
 * @param {AuthOptions} auth - Optional security credentials, keyed by scheme name
 * @param {RequestOptions} options - Optional abort signal, extra headers and timeout
 */
export async function getPetByIdUsingGet(
  {
    petId,
  }: {
    petId: number;
  },
  auth?: AuthOptions,
  options?: RequestOptions,
) {
  return fetch(
    `https://petstore.swagger.io/v2/pet/${encodeURIComponent(String(petId))}`,
    {
      method: "GET",
      headers: {
        ...(auth?.["api_key"] != null
          ? { api_key: String(auth?.["api_key"]) }
          : {}),
        ...options?.headers,
      },
      signal: options?.signal
        ? options?.timeout
          ? AbortSignal.any([
              options?.signal,
              AbortSignal.timeout(options?.timeout),
            ])
          : options?.signal
        : options?.timeout
          ? AbortSignal.timeout(options?.timeout)
          : undefined,
    },
  ).then(async (response) => (await response.json()) as Pet);
}
export type updatePetWithFormUsingPostResponses = {
  "405": unknown;
};
/** Updates a pet in the store with form data
 * @param {number} petId - [path] ID of pet that needs to be updated
 * @param {string | undefined} req.name
 * @param {string | undefined} req.status
 * @param {AuthOptions} auth - Optional security credentials, keyed by scheme name
 * @param {RequestOptions} options - Optional abort signal, extra headers and timeout
 */
export async function updatePetWithFormUsingPost(
  {
    petId,
  }: {
    petId: number;
  },
  req: {
    name?: string;
    status?: string;
  },
  auth?: AuthOptions,
  options?: RequestOptions,
) {
  return fetch(
    `https://petstore.swagger.io/v2/pet/${encodeURIComponent(String(petId))}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(auth?.["petstore_auth"] != null
          ? { Authorization: `Bearer ${String(auth?.["petstore_auth"])}` }
          : {}),
        ...options?.headers,
      },
      signal: options?.signal
        ? options?.timeout
          ? AbortSignal.any([
              options?.signal,
              AbortSignal.timeout(options?.timeout),
            ])
          : options?.signal
        : options?.timeout
          ? AbortSignal.timeout(options?.timeout)
          : undefined,
      body: JSON.stringify(req),
    },
  ).then(async (response) => (await response.json()) as unknown);
}
export type deletePetUsingDeleteResponses = {
  "400": unknown;
  "404": unknown;
};
/** Deletes a pet
 * @param {string | undefined} apiKey - [header]
 * @param {number} petId - [path] Pet id to delete
 * @param {AuthOptions} auth - Optional security credentials, keyed by scheme name
 * @param {RequestOptions} options - Optional abort signal, extra headers and timeout
 */
export async function deletePetUsingDelete(
  {
    apiKey,
    petId,
  }: {
    apiKey?: string;
    petId: number;
  },
  auth?: AuthOptions,
  options?: RequestOptions,
) {
  return fetch(
    `https://petstore.swagger.io/v2/pet/${encodeURIComponent(String(petId))}`,
    {
      method: "DELETE",
      headers: {
        api_key: encodeURIComponent(String(apiKey)),
        ...(auth?.["petstore_auth"] != null
          ? { Authorization: `Bearer ${String(auth?.["petstore_auth"])}` }
          : {}),
        ...options?.headers,
      },
      signal: options?.signal
        ? options?.timeout
          ? AbortSignal.any([
              options?.signal,
              AbortSignal.timeout(options?.timeout),
            ])
          : options?.signal
        : options?.timeout
          ? AbortSignal.timeout(options?.timeout)
          : undefined,
    },
  ).then(async (response) => (await response.json()) as unknown);
}
/** uploads an image
 * @param {number} petId - [path] ID of pet to update
 * @param {string | undefined} req.additionalMetadata
 * @param {Blob | undefined} req.file
 * @param {AuthOptions} auth - Optional security credentials, keyed by scheme name
 * @param {RequestOptions} options - Optional abort signal, extra headers and timeout
 */
export async function uploadFileUsingPost(
  {
    petId,
  }: {
    petId: number;
  },
  req: {
    additionalMetadata?: string;
    file?: globalThis.Blob;
  },
  auth?: AuthOptions,
  options?: RequestOptions,
) {
  return fetch(
    `https://petstore.swagger.io/v2/pet/${encodeURIComponent(String(petId))}/uploadImage`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(auth?.["petstore_auth"] != null
          ? { Authorization: `Bearer ${String(auth?.["petstore_auth"])}` }
          : {}),
        ...options?.headers,
      },
      signal: options?.signal
        ? options?.timeout
          ? AbortSignal.any([
              options?.signal,
              AbortSignal.timeout(options?.timeout),
            ])
          : options?.signal
        : options?.timeout
          ? AbortSignal.timeout(options?.timeout)
          : undefined,
      body: JSON.stringify(req),
    },
  ).then(async (response) => (await response.json()) as ApiResponse);
}
/** Returns a map of status codes to quantities. Returns pet inventories by status
 * @param {AuthOptions} auth - Optional security credentials, keyed by scheme name
 * @param {RequestOptions} options - Optional abort signal, extra headers and timeout
 */
export async function getInventoryUsingGet(
  auth?: AuthOptions,
  options?: RequestOptions,
) {
  return fetch(`https://petstore.swagger.io/v2/store/inventory`, {
    method: "GET",
    headers: {
      ...(auth?.["api_key"] != null
        ? { api_key: String(auth?.["api_key"]) }
        : {}),
      ...options?.headers,
    },
    signal: options?.signal
      ? options?.timeout
        ? AbortSignal.any([
            options?.signal,
            AbortSignal.timeout(options?.timeout),
          ])
        : options?.signal
      : options?.timeout
        ? AbortSignal.timeout(options?.timeout)
        : undefined,
  }).then(
    async (response) => (await response.json()) as Record<string, unknown>,
  );
}
export type getOrderByIdUsingGetResponses = {
  "200": Order;
  "400": unknown;
  "404": unknown;
};
/** For valid response try integer IDs with value >= 1 and <= 10. Other values will generated exceptions. Find purchase order by ID
 * @param {number} orderId - [path] ID of pet that needs to be fetched
 * @param {RequestOptions} options - Optional abort signal, extra headers and timeout
 */
export async function getOrderByIdUsingGet(
  {
    orderId,
  }: {
    orderId: number;
  },
  options?: RequestOptions,
) {
  return fetch(
    `https://petstore.swagger.io/v2/store/order/${encodeURIComponent(String(orderId))}`,
    {
      method: "GET",
      headers: { ...options?.headers },
      signal: options?.signal
        ? options?.timeout
          ? AbortSignal.any([
              options?.signal,
              AbortSignal.timeout(options?.timeout),
            ])
          : options?.signal
        : options?.timeout
          ? AbortSignal.timeout(options?.timeout)
          : undefined,
    },
  ).then(async (response) => (await response.json()) as Order);
}
export type deleteOrderUsingDeleteResponses = {
  "400": unknown;
  "404": unknown;
};
/** For valid response try integer IDs with positive integer value. Negative or non-integer values will generate API errors. Delete purchase order by ID
 * @param {number} orderId - [path] ID of the order that needs to be deleted
 * @param {RequestOptions} options - Optional abort signal, extra headers and timeout
 */
export async function deleteOrderUsingDelete(
  {
    orderId,
  }: {
    orderId: number;
  },
  options?: RequestOptions,
) {
  return fetch(
    `https://petstore.swagger.io/v2/store/order/${encodeURIComponent(String(orderId))}`,
    {
      method: "DELETE",
      headers: { ...options?.headers },
      signal: options?.signal
        ? options?.timeout
          ? AbortSignal.any([
              options?.signal,
              AbortSignal.timeout(options?.timeout),
            ])
          : options?.signal
        : options?.timeout
          ? AbortSignal.timeout(options?.timeout)
          : undefined,
    },
  ).then(async (response) => (await response.json()) as unknown);
}
export type placeOrderUsingPostResponses = {
  "200": Order;
  "400": unknown;
};
/** Place an order for a pet
 * @param {RequestOptions} options - Optional abort signal, extra headers and timeout
 */
export async function placeOrderUsingPost(
  req: Order,
  options?: RequestOptions,
) {
  return fetch(`https://petstore.swagger.io/v2/store/order`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...options?.headers },
    signal: options?.signal
      ? options?.timeout
        ? AbortSignal.any([
            options?.signal,
            AbortSignal.timeout(options?.timeout),
          ])
        : options?.signal
      : options?.timeout
        ? AbortSignal.timeout(options?.timeout)
        : undefined,
    body: JSON.stringify(req),
  }).then(async (response) => (await response.json()) as Order);
}
export type createUserUsingPostResponses = {
  default: unknown;
};
/** This can only be done by the logged in user.. Create user
 * @param {RequestOptions} options - Optional abort signal, extra headers and timeout
 */
export async function createUserUsingPost(req: User, options?: RequestOptions) {
  return fetch(`https://petstore.swagger.io/v2/user`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...options?.headers },
    signal: options?.signal
      ? options?.timeout
        ? AbortSignal.any([
            options?.signal,
            AbortSignal.timeout(options?.timeout),
          ])
        : options?.signal
      : options?.timeout
        ? AbortSignal.timeout(options?.timeout)
        : undefined,
    body: JSON.stringify(req),
  }).then(async (response) => (await response.json()) as unknown);
}
export type logoutUserUsingGetResponses = {
  default: unknown;
};
/** Logs out current logged in user session
 * @param {RequestOptions} options - Optional abort signal, extra headers and timeout
 */
export async function logoutUserUsingGet(options?: RequestOptions) {
  return fetch(`https://petstore.swagger.io/v2/user/logout`, {
    method: "GET",
    headers: { ...options?.headers },
    signal: options?.signal
      ? options?.timeout
        ? AbortSignal.any([
            options?.signal,
            AbortSignal.timeout(options?.timeout),
          ])
        : options?.signal
      : options?.timeout
        ? AbortSignal.timeout(options?.timeout)
        : undefined,
  }).then(async (response) => (await response.json()) as unknown);
}
export type createUsersWithArrayInputUsingPostResponses = {
  default: unknown;
};
/** Creates list of users with given input array
 * @param {RequestOptions} options - Optional abort signal, extra headers and timeout
 */
export async function createUsersWithArrayInputUsingPost(
  req: unknown,
  options?: RequestOptions,
) {
  return fetch(`https://petstore.swagger.io/v2/user/createWithArray`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...options?.headers },
    signal: options?.signal
      ? options?.timeout
        ? AbortSignal.any([
            options?.signal,
            AbortSignal.timeout(options?.timeout),
          ])
        : options?.signal
      : options?.timeout
        ? AbortSignal.timeout(options?.timeout)
        : undefined,
    body: JSON.stringify(req),
  }).then(async (response) => (await response.json()) as unknown);
}
export type createUsersWithListInputUsingPostResponses = {
  default: unknown;
};
/** Creates list of users with given input array
 * @param {RequestOptions} options - Optional abort signal, extra headers and timeout
 */
export async function createUsersWithListInputUsingPost(
  req: unknown,
  options?: RequestOptions,
) {
  return fetch(`https://petstore.swagger.io/v2/user/createWithList`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...options?.headers },
    signal: options?.signal
      ? options?.timeout
        ? AbortSignal.any([
            options?.signal,
            AbortSignal.timeout(options?.timeout),
          ])
        : options?.signal
      : options?.timeout
        ? AbortSignal.timeout(options?.timeout)
        : undefined,
    body: JSON.stringify(req),
  }).then(async (response) => (await response.json()) as unknown);
}
export type getUserByNameUsingGetResponses = {
  "200": User;
  "400": unknown;
  "404": unknown;
};
/** Get user by user name
 * @param {string} username - [path] The name that needs to be fetched. Use user1 for testing.
 * @param {RequestOptions} options - Optional abort signal, extra headers and timeout
 */
export async function getUserByNameUsingGet(
  {
    username,
  }: {
    username: string;
  },
  options?: RequestOptions,
) {
  return fetch(
    `https://petstore.swagger.io/v2/user/${encodeURIComponent(String(username))}`,
    {
      method: "GET",
      headers: { ...options?.headers },
      signal: options?.signal
        ? options?.timeout
          ? AbortSignal.any([
              options?.signal,
              AbortSignal.timeout(options?.timeout),
            ])
          : options?.signal
        : options?.timeout
          ? AbortSignal.timeout(options?.timeout)
          : undefined,
    },
  ).then(async (response) => (await response.json()) as User);
}
export type updateUserUsingPutResponses = {
  "400": unknown;
  "404": unknown;
};
/** This can only be done by the logged in user.. Updated user
 * @param {string} username - [path] name that need to be updated
 * @param {RequestOptions} options - Optional abort signal, extra headers and timeout
 */
export async function updateUserUsingPut(
  {
    username,
  }: {
    username: string;
  },
  req: User,
  options?: RequestOptions,
) {
  return fetch(
    `https://petstore.swagger.io/v2/user/${encodeURIComponent(String(username))}`,
    {
      method: "PUT",
      headers: { "Content-Type": "application/json", ...options?.headers },
      signal: options?.signal
        ? options?.timeout
          ? AbortSignal.any([
              options?.signal,
              AbortSignal.timeout(options?.timeout),
            ])
          : options?.signal
        : options?.timeout
          ? AbortSignal.timeout(options?.timeout)
          : undefined,
      body: JSON.stringify(req),
    },
  ).then(async (response) => (await response.json()) as unknown);
}
export type deleteUserUsingDeleteResponses = {
  "400": unknown;
  "404": unknown;
};
/** This can only be done by the logged in user.. Delete user
 * @param {string} username - [path] The name that needs to be deleted
 * @param {RequestOptions} options - Optional abort signal, extra headers and timeout
 */
export async function deleteUserUsingDelete(
  {
    username,
  }: {
    username: string;
  },
  options?: RequestOptions,
) {
  return fetch(
    `https://petstore.swagger.io/v2/user/${encodeURIComponent(String(username))}`,
    {
      method: "DELETE",
      headers: { ...options?.headers },
      signal: options?.signal
        ? options?.timeout
          ? AbortSignal.any([
              options?.signal,
              AbortSignal.timeout(options?.timeout),
            ])
          : options?.signal
        : options?.timeout
          ? AbortSignal.timeout(options?.timeout)
          : undefined,
    },
  ).then(async (response) => (await response.json()) as unknown);
}
export type loginUserUsingGetResponses = {
  "200": string;
  "400": unknown;
};
/** Logs user into the system
 * @param {string} username - [query] The user name for login
 * @param {string} password - [query] The password for login in clear text
 * @param {RequestOptions} options - Optional abort signal, extra headers and timeout
 */
export async function loginUserUsingGet(
  {
    username,
    password,
  }: {
    username: string;
    password: string;
  },
  options?: RequestOptions,
) {
  return fetch(
    `https://petstore.swagger.io/v2/user/login` +
      (() => {
        const q = new URLSearchParams();
        q.append("username", String(username));
        q.append("password", String(password));
        const s = q.toString();
        return s ? `?${s}` : "";
      })(),
    {
      method: "GET",
      headers: { ...options?.headers },
      signal: options?.signal
        ? options?.timeout
          ? AbortSignal.any([
              options?.signal,
              AbortSignal.timeout(options?.timeout),
            ])
          : options?.signal
        : options?.timeout
          ? AbortSignal.timeout(options?.timeout)
          : undefined,
    },
  ).then(async (response) => (await response.json()) as string);
}
