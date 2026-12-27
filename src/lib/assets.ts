import heroEnterpriseEcosystem from '../assets/images/hero_enterprise_ecosystem_1798201619108.jpg';
import automationWorkflowVisual from '../assets/images/automation_workflow_visual_1798201622129.jpg';
import softwareErpDashboard from '../assets/images/software_erp_dashboard_1798201622708.jpg';
import mobileAppEcosystem from '../assets/images/mobile_app_ecosystem_1798201622014.jpg';
import aiIntelligenceCore from '../assets/images/ai_intelligence_core_1798201623364.jpg';
import serviceWebEcommerce from '../assets/images/service_web_ecommerce_1798369609188.jpg';
import serviceUiUxDesign from '../assets/images/service_ui_ux_design_1798369609905.jpg';
import serviceCloudApi from '../assets/images/service_cloud_api_1798369609978.jpg';

export const ASSETS = {
  heroEnterprise: heroEnterpriseEcosystem,
  automationWorkflow: automationWorkflowVisual,
  softwareErp: softwareErpDashboard,
  mobileApps: mobileAppEcosystem,
  aiCore: aiIntelligenceCore,
  webEcommerce: serviceWebEcommerce,
  uiUxDesign: serviceUiUxDesign,
  cloudApi: serviceCloudApi,
};

export const SERVICE_IMAGE_MAP: Record<string, string> = {
  'website-development': serviceWebEcommerce,
  'ai-business-automation': automationWorkflowVisual,
  'custom-software-development': softwareErpDashboard,
  'mobile-app-development': mobileAppEcosystem,
  'ai-intelligent-solutions': aiIntelligenceCore,
  'ui-ux-digital-experience-design': serviceUiUxDesign,
  'ui-ux-design': serviceUiUxDesign,
  'cloud-api-integration': serviceCloudApi,
};

export function getServiceImage(service: {
  id?: string;
  slug?: string;
  category?: string;
  title?: string;
}): string {
  const bySlug = service.slug ? SERVICE_IMAGE_MAP[service.slug] : undefined;
  if (bySlug) return bySlug;

  const byId = service.id ? SERVICE_IMAGE_MAP[service.id] : undefined;
  if (byId) return byId;

  const key = `${service.category || ''} ${service.title || ''}`.toLowerCase();
  if (key.includes('automation') || key.includes('whatsapp') || key.includes('workflow')) {
    return automationWorkflowVisual;
  }
  if (key.includes('software') || key.includes('erp') || key.includes('crm') || key.includes('billing')) {
    return softwareErpDashboard;
  }
  if (key.includes('mobile') || key.includes('app') || key.includes('android') || key.includes('ios')) {
    return mobileAppEcosystem;
  }
  if (key.includes('ai') || key.includes('intelligent') || key.includes('agent')) {
    return aiIntelligenceCore;
  }
  if (key.includes('ui') || key.includes('ux') || key.includes('design')) {
    return serviceUiUxDesign;
  }
  if (key.includes('cloud') || key.includes('api') || key.includes('integration')) {
    return serviceCloudApi;
  }
  if (key.includes('web') || key.includes('e-commerce') || key.includes('ecommerce')) {
    return serviceWebEcommerce;
  }

  return heroEnterpriseEcosystem;
}
