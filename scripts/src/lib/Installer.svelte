<script lang="ts">
  import {getInstallerVersions} from "./Api";
  import DownloadIcon from "./DownloadIcon.svelte";

  const win32 = navigator.platform == "Win32"

  let expertOptions = false;
  let selectedVersion = "";
  const versions = getDownloads();

  async function getDownloads() {
    const downloads = await getInstallerVersions();
    const stable = downloads.find(v => v.stable);
    selectedVersion = stable?.url ?? "";
    return {downloads, stable, latest: downloads[0]};
  }

  function showBetaVersions(latestBetaUrl: string) {
    selectedVersion = latestBetaUrl;
    expertOptions = true;
  }
</script>

<main>
  {#await versions}
    <p>Loading versions..</p>
  {:then {downloads, stable, latest}}
    {@const showBeta = latest && !latest.stable && !expertOptions}
    {@const installerBeta = showBeta && latest.version.startsWith("2.0.")}

    <p>
      {#if showBeta && stable}
        Installer Version: {stable.version} (Stable)<br />
      {/if}
      {#if installerBeta}
        Fabric Installer 2.0 is now in beta.
      {/if}
      <a href="/2026/12/17/fabric-installer.html">
        See what's new{installerBeta ? "" : " in Fabric Installer 2.0"}
      </a>
      {#if showBeta}
        · <a href="#installer-version" on:click|preventDefault={() => showBetaVersions(latest.url)}>Show beta versions</a>
      {/if}
    </p>

    {#if expertOptions}
      Installer Version:
      <select id="installer-version" bind:value={selectedVersion} style="min-width: 200px">
        {#each downloads as version}
          <option value={version.url}>{version.version}</option>
        {/each}
      </select>

      <br />
      <br />
    {/if}

    <div class="download">
      <p>
        The Minecraft and Fabric Loader versions can be selected in the installer, this download
        works for every version we support.
      </p>

      {#if win32}
      <p>
        <a class="button primary large" href={selectedVersion.replace('.jar', '.exe')}>
          <DownloadIcon/> Download for Windows
        </a>
        <br>
        <a href={selectedVersion}>
          Download universal jar
        </a>
      </p>
    {:else}
      <p>
        <a class="button primary large" href={selectedVersion}>
          <DownloadIcon/> Download installer (Universal/.JAR)
        </a>
        <br>
        <a href={selectedVersion.replace('.jar', '.exe')}>
          Download for Windows
        </a>
      </p>
    {/if}
    </div>
  {:catch error}
    <p style="color: red">Error: {error.message}</p>
    <p>
      For support please visit one of our
      <a href="/discuss/">community discussion</a>
      groups.
    </p>
  {/await}

</main>
