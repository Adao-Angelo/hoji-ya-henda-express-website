/** Avatar falso (pravatar.cc) — o mesmo `seed` devolve sempre a mesma cara. */
export function fakeAvatarUrl(seed: string, size = 128) {
  return `https://i.pravatar.cc/${size}?u=${encodeURIComponent(seed)}`;
}
