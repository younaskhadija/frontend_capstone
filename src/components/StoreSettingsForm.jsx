import { useState } from 'react';
import './StoreSettingsForm.css';

const defaultSettings = {
  storeName: 'Northstar Goods',
  storeEmail: 'hello@northstargoods.com',
  phone: '+1 (555) 014-2398',
  address: '120 Market Street',
  city: 'San Francisco',
  region: 'California',
  postalCode: '94105',
  country: 'United States',
  currency: 'USD',
  orderPrefix: 'NS-',
  lowStockThreshold: '5',
  orderNotifications: true,
  lowStockNotifications: true,
  marketingEmails: false,
};

export default function StoreSettingsForm({ initialSettings = {}, onSave }) {
  const [settings, setSettings] = useState({ ...defaultSettings, ...initialSettings });
  const [saved, setSaved] = useState(false);

  function updateSetting(event) {
    const { name, value, type, checked } = event.target;
    setSettings((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }));
    setSaved(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSave?.(settings);
    setSaved(true);
  }

  function resetForm() {
    setSettings({ ...defaultSettings, ...initialSettings });
    setSaved(false);
  }

  return (
    <form className="store-settings" onSubmit={handleSubmit}>
      <div className="store-settings__header">
        <div>
          <p className="store-settings__eyebrow">Store management</p>
          <h1>Store settings</h1>
          <p className="store-settings__intro">
            Update the information customers see and the preferences that keep your store running.
          </p>
        </div>
        {saved && <p className="store-settings__success" role="status">Changes saved</p>}
      </div>

      <section className="settings-card" aria-labelledby="details-heading">
        <div className="settings-card__title">
          <h2 id="details-heading">Store details</h2>
          <p>These details appear on receipts and customer communications.</p>
        </div>
        <div className="settings-grid">
          <label className="field field--wide">
            <span>Store name</span>
            <input name="storeName" value={settings.storeName} onChange={updateSetting} required />
          </label>
          <label className="field">
            <span>Customer support email</span>
            <input name="storeEmail" type="email" value={settings.storeEmail} onChange={updateSetting} required />
          </label>
          <label className="field">
            <span>Phone number</span>
            <input name="phone" type="tel" value={settings.phone} onChange={updateSetting} />
          </label>
        </div>
      </section>

      <section className="settings-card" aria-labelledby="address-heading">
        <div className="settings-card__title">
          <h2 id="address-heading">Business address</h2>
          <p>Used for tax and shipping calculations.</p>
        </div>
        <div className="settings-grid">
          <label className="field field--wide">
            <span>Street address</span>
            <input name="address" value={settings.address} onChange={updateSetting} />
          </label>
          <label className="field">
            <span>City</span>
            <input name="city" value={settings.city} onChange={updateSetting} />
          </label>
          <label className="field">
            <span>State / region</span>
            <input name="region" value={settings.region} onChange={updateSetting} />
          </label>
          <label className="field">
            <span>Postal code</span>
            <input name="postalCode" value={settings.postalCode} onChange={updateSetting} />
          </label>
          <label className="field">
            <span>Country</span>
            <select name="country" value={settings.country} onChange={updateSetting}>
              <option>United States</option>
              <option>Canada</option>
              <option>United Kingdom</option>
              <option>Pakistan</option>
              <option>Australia</option>
            </select>
          </label>
        </div>
      </section>

      <section className="settings-card" aria-labelledby="operations-heading">
        <div className="settings-card__title">
          <h2 id="operations-heading">Orders & inventory</h2>
          <p>Set the defaults your team uses every day.</p>
        </div>
        <div className="settings-grid">
          <label className="field">
            <span>Store currency</span>
            <select name="currency" value={settings.currency} onChange={updateSetting}>
              <option value="USD">USD — US Dollar</option>
              <option value="EUR">EUR — Euro</option>
              <option value="GBP">GBP — British Pound</option>
              <option value="PKR">PKR — Pakistani Rupee</option>
            </select>
          </label>
          <label className="field">
            <span>Order number prefix</span>
            <input name="orderPrefix" value={settings.orderPrefix} onChange={updateSetting} maxLength="10" />
          </label>
          <label className="field">
            <span>Low stock alert at</span>
            <input name="lowStockThreshold" type="number" min="0" value={settings.lowStockThreshold} onChange={updateSetting} />
            <small>Send an alert when an item reaches this quantity.</small>
          </label>
        </div>
      </section>

      <section className="settings-card" aria-labelledby="notifications-heading">
        <div className="settings-card__title">
          <h2 id="notifications-heading">Notifications</h2>
          <p>Choose which updates your team receives.</p>
        </div>
        <div className="settings-toggles">
          <Toggle name="orderNotifications" checked={settings.orderNotifications} onChange={updateSetting} title="New order notifications" description="Get an email whenever a customer places an order." />
          <Toggle name="lowStockNotifications" checked={settings.lowStockNotifications} onChange={updateSetting} title="Low stock alerts" description="Be notified when an item's inventory drops below its threshold." />
          <Toggle name="marketingEmails" checked={settings.marketingEmails} onChange={updateSetting} title="Product updates" description="Receive occasional news about new store tools and features." />
        </div>
      </section>

      <div className="store-settings__actions">
        <button className="button button--secondary" type="button" onClick={resetForm}>Discard changes</button>
        <button className="button button--primary" type="submit">Save changes</button>
      </div>
    </form>
  );
}

function Toggle({ name, checked, onChange, title, description }) {
  return (
    <label className="toggle-row">
      <span>
        <strong>{title}</strong>
        <small>{description}</small>
      </span>
      <input className="toggle-row__input" type="checkbox" name={name} checked={checked} onChange={onChange} />
      <span className="toggle-row__switch" aria-hidden="true" />
    </label>
  );
}
