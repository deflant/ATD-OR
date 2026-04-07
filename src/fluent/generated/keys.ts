import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    acl_atd_workspace_route: {
                        table: 'sys_security_acl'
                        id: '511494a31dd24134887eaacad90effdf'
                    }
                    acl_dgfip_create: {
                        table: 'sys_security_acl'
                        id: 'fc60ee7e44b643109dead3c16bbbce9c'
                    }
                    acl_dgfip_delete: {
                        table: 'sys_security_acl'
                        id: '4935122b732c4df1a8f9f62ca2b9ff7e'
                    }
                    acl_dgfip_read: {
                        table: 'sys_security_acl'
                        id: '485a993e32cd4ec68f35584dd002c191'
                    }
                    acl_dgfip_write: {
                        table: 'sys_security_acl'
                        id: '15bdfa64a4e5416fb3b4c7c05183190a'
                    }
                    acl_notice_create: {
                        table: 'sys_security_acl'
                        id: '004d4527f3bb4ef9bf31a3b002136916'
                    }
                    acl_notice_delete: {
                        table: 'sys_security_acl'
                        id: '638480391f784f7f9dfced9ef237d5c9'
                    }
                    acl_notice_read: {
                        table: 'sys_security_acl'
                        id: 'c989452530994455b2bbfdffe33dee84'
                    }
                    acl_notice_write_admin: {
                        table: 'sys_security_acl'
                        id: 'de257c6aaeaa431f956fb46f88dd22e8'
                    }
                    acl_notice_write_agent: {
                        table: 'sys_security_acl'
                        id: '3d24f8402c5548b8b7a7d10912e418d4'
                    }
                    acl_type_create: {
                        table: 'sys_security_acl'
                        id: 'e7f284854f324a4ebba1ad491623e2cb'
                    }
                    acl_type_delete: {
                        table: 'sys_security_acl'
                        id: '13e420a78a184f16a398896b7a981d62'
                    }
                    acl_type_read: {
                        table: 'sys_security_acl'
                        id: 'c212e44a25114b638816175b2bc762ab'
                    }
                    acl_type_write: {
                        table: 'sys_security_acl'
                        id: 'e719ca38af7041e5a73840e321c3098d'
                    }
                    app_all_atd: {
                        table: 'sys_ux_applicability_m2m_list'
                        id: '6e84da6986a64c2e85686db68c642c77'
                    }
                    app_dgfip: {
                        table: 'sys_ux_applicability_m2m_list'
                        id: '38a14153ef454394a58de2c205aaad1f'
                    }
                    app_groups: {
                        table: 'sys_ux_applicability_m2m_list'
                        id: '90317e7a9b8e456caeec0db4b5351c86'
                    }
                    app_my_active: {
                        table: 'sys_ux_applicability_m2m_list'
                        id: '44ee93dbd51c469d992120c9d5c3c806'
                    }
                    app_my_pending: {
                        table: 'sys_ux_applicability_m2m_list'
                        id: '53838e906cb54b1e960616dccb7050a4'
                    }
                    app_types: {
                        table: 'sys_ux_applicability_m2m_list'
                        id: '44e19ad52d2243b885efd783f09c5405'
                    }
                    atd_admin_applicability: {
                        table: 'sys_ux_applicability'
                        id: '6be4278450884c86a77fbfb091f25c11'
                    }
                    atd_all_users_applicability: {
                        table: 'sys_ux_applicability'
                        id: '565eee51e0b942dc9f6d7a442bbc714a'
                    }
                    atd_dash_overview_tab: {
                        table: 'par_dashboard_tab'
                        id: 'bbf567cac6384e84bf31fa3aa3d062ab'
                    }
                    atd_dash_trends_tab: {
                        table: 'par_dashboard_tab'
                        id: 'fbb4deb707954ab485d8a246cd94cb2b'
                    }
                    atd_dashboard: {
                        table: 'par_dashboard'
                        id: '15d0b67bafb74df286b3800bcc5ff46a'
                    }
                    atd_lifecycle_flow: {
                        table: 'sys_hub_flow'
                        id: '5b5200c2e7124076989eb194a44be4b8'
                    }
                    atd_lifecycle_trigger: {
                        table: 'sys_hub_trigger_instance_v2'
                        id: 'b7fc7b5c1bfb4578b09f07d7a2482a97'
                    }
                    atd_list_menu_config: {
                        table: 'sys_ux_list_menu_config'
                        id: '13c260bd11434620be1ea96d94e561f1'
                    }
                    atd_management_workspace: {
                        table: 'sys_ux_page_registry'
                        id: '12e81d53cac240b8a4425e491a4a9020'
                    }
                    atd_management_workspace_sys_ux_app_config_workspace: {
                        table: 'sys_ux_app_config'
                        id: 'dc291344e4f040c9a989308ae3c0ea7a'
                    }
                    atd_management_workspace_sys_ux_app_route_home: {
                        table: 'sys_ux_app_route'
                        id: 'dce55522428d43b5b3a7755531370c0f'
                    }
                    atd_management_workspace_sys_ux_app_route_list: {
                        table: 'sys_ux_app_route'
                        id: 'baec31f07274431698c5e415dd4df86a'
                    }
                    atd_management_workspace_sys_ux_app_route_record: {
                        table: 'sys_ux_app_route'
                        id: '19ffbd338daa4eab8d0760b142a066ca'
                    }
                    'atd_management_workspace_sys_ux_app_route_simple-list': {
                        table: 'sys_ux_app_route'
                        id: 'a3a1b011ae514b24a7190711dfdb0583'
                    }
                    atd_management_workspace_sys_ux_macroponent_record: {
                        table: 'sys_ux_macroponent'
                        id: 'b88c31e5a5464f3ea06736d7082543a5'
                    }
                    atd_management_workspace_sys_ux_page_property_chrome_footer: {
                        table: 'sys_ux_page_property'
                        id: '177affded838457887ba38638e9f6f20'
                    }
                    atd_management_workspace_sys_ux_page_property_chrome_header: {
                        table: 'sys_ux_page_property'
                        id: 'a98155e48d7a43afa00ccef2e60ac14d'
                    }
                    atd_management_workspace_sys_ux_page_property_chrome_tab: {
                        table: 'sys_ux_page_property'
                        id: '89c7e6bc3db4431891864e98b1dd3579'
                    }
                    atd_management_workspace_sys_ux_page_property_chrome_toolbar: {
                        table: 'sys_ux_page_property'
                        id: '05a01c9447bc493e84fe11a8955392a9'
                    }
                    atd_management_workspace_sys_ux_page_property_listConfigId: {
                        table: 'sys_ux_page_property'
                        id: '08e96da78c6249adae6b84452e67a860'
                    }
                    atd_management_workspace_sys_ux_page_property_view: {
                        table: 'sys_ux_page_property'
                        id: '3b43af7883a84e628bc4dd64ccab81c7'
                    }
                    atd_management_workspace_sys_ux_page_property_wbApplicabilityConfigId: {
                        table: 'sys_ux_page_property'
                        id: 'dd8d61f4c8eb4c53a25d81568f0de8d5'
                    }
                    atd_management_workspace_sys_ux_registry_m2m_category_unifiedNav: {
                        table: 'sys_ux_registry_m2m_category'
                        id: 'c70e8d372efc4088bf45a4989c3bd7ad'
                    }
                    atd_management_workspace_sys_ux_screen_home: {
                        table: 'sys_ux_screen'
                        id: '052e9f2e1ea94f3db37c1c07e84296da'
                    }
                    atd_management_workspace_sys_ux_screen_list: {
                        table: 'sys_ux_screen'
                        id: 'eb76fea20c494b4699057355978221b3'
                    }
                    atd_management_workspace_sys_ux_screen_record: {
                        table: 'sys_ux_screen'
                        id: '4014f32f2f52487d83a72557a5cef369'
                    }
                    'atd_management_workspace_sys_ux_screen_simple-list': {
                        table: 'sys_ux_screen'
                        id: '1ecb4eeb3f0f411886539e13c55f881c'
                    }
                    atd_management_workspace_sys_ux_screen_type_home: {
                        table: 'sys_ux_screen_type'
                        id: 'f6e21a47cbfc484bb54ce69b256e1d9c'
                    }
                    atd_management_workspace_sys_ux_screen_type_list: {
                        table: 'sys_ux_screen_type'
                        id: '120ebb4918d8458e8d31314bfa41cff0'
                    }
                    atd_management_workspace_sys_ux_screen_type_record: {
                        table: 'sys_ux_screen_type'
                        id: '85cd1a50a77c44f3bce286557ea9f1ba'
                    }
                    'atd_management_workspace_sys_ux_screen_type_simple-list': {
                        table: 'sys_ux_screen_type'
                        id: 'bdf24697cbc04ddea07fbcfc213f3503'
                    }
                    atd_type_01: {
                        table: 'x_snc_atd_or_type'
                        id: '09538e10fae94702a5e6b03e4f0d847f'
                    }
                    atd_type_02: {
                        table: 'x_snc_atd_or_type'
                        id: '5758e11aabdd4d1d8d4339771bdd05fa'
                    }
                    atd_type_03: {
                        table: 'x_snc_atd_or_type'
                        id: 'ef09708c2b974d1b8d62d3e0a68f59b1'
                    }
                    atd_type_04: {
                        table: 'x_snc_atd_or_type'
                        id: '3212f0ba72b342ed9cb7ee2b58a649ee'
                    }
                    atd_type_05: {
                        table: 'x_snc_atd_or_type'
                        id: '131b72e6888440efa222fc3ca905cbc6'
                    }
                    atd_type_06: {
                        table: 'x_snc_atd_or_type'
                        id: '06303817ad3a480799d8b67c90a2b1f6'
                    }
                    atd_type_07: {
                        table: 'x_snc_atd_or_type'
                        id: '42ce92066fd74d26b818fc48a3e60263'
                    }
                    atd_type_08: {
                        table: 'x_snc_atd_or_type'
                        id: '180450b2993346ffabbf8f328a0dadf3'
                    }
                    atd_type_09: {
                        table: 'x_snc_atd_or_type'
                        id: 'b1bc375caeb2422789dd7c3932b3136d'
                    }
                    atd_type_10: {
                        table: 'x_snc_atd_or_type'
                        id: '53382f7025124accbfce909f53a0d23f'
                    }
                    b1_is_insert: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: '114cc008ae484cb2ae0a815e189b62b1'
                    }
                    b1_lookup_type: {
                        table: 'sys_hub_action_instance_v2'
                        id: 'adb085bf0abd4f4fbd8c0ccbfa02f771'
                    }
                    b1_needs_assign: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: '49dc30c432f34ee5bfe2073781368c86'
                    }
                    b1_type_found: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: 'e9f8d3e39d384aa482120c50d574348a'
                    }
                    b1_update_notice: {
                        table: 'sys_hub_action_instance_v2'
                        id: '6c283ffebbd14fcebdac22707d92d3c9'
                    }
                    b2_closed_at_empty: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: '093c4ab1e4cb490c8bc46940ad5b4b0b'
                    }
                    b2_is_closed: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: '0da5a83c31a345128e3e7967bb217061'
                    }
                    b2_set_closed_at: {
                        table: 'sys_hub_action_instance_v2'
                        id: '7ea779f45d41471181f362b385d0412e'
                    }
                    b23_is_update: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: '027f8e3478c74d60810a5ae43c958ab3'
                    }
                    b3_audit_log: {
                        table: 'sys_hub_action_instance_v2'
                        id: '561f7cfd63df40ebb6199a6178f00b94'
                    }
                    b3_check_closed_reopen: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: '5714ef38ae5741488e5b1b3381cd5708'
                    }
                    b3_check_new_to_closed: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: '8459d9f83aee4abca4e877399cafdd86'
                    }
                    b3_end_closed: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: 'b03cb016e9384dd0bba352a6ad0e911a'
                    }
                    b3_end_new: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: 'b7e3b738fe454899a38b92ea8a600d9a'
                    }
                    b3_is_state_change: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: 'bdb089d574c34a1ca0bd8b24197d8155'
                    }
                    b3_log_closed_err: {
                        table: 'sys_hub_action_instance_v2'
                        id: '015505caa1b441ac8a2beb882b9f46a9'
                    }
                    b3_log_new_err: {
                        table: 'sys_hub_action_instance_v2'
                        id: '84a4b9177ca24e4f9a6a43ca924455a5'
                    }
                    b3_loop_changes: {
                        table: 'sys_hub_flow_logic_instance_v2'
                        id: '636c7539f5374a82af4f402ef918cc21'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'a0996f642bf6431c8cd67e1c8e48e08b'
                    }
                    br_set_closed_at: {
                        table: 'sys_script'
                        id: '481211e0097743d8bb75af17668dabd7'
                    }
                    br_validate_bank: {
                        table: 'sys_script'
                        id: 'b476da750f4d46e493ec5ec720d24f8f'
                    }
                    br_validate_pending: {
                        table: 'sys_script'
                        id: '788a89bb105042f89f2850db5048650e'
                    }
                    br_validate_state_transition: {
                        table: 'sys_script'
                        id: 'a59e2e2860cb41838dce98b323cf63fd'
                    }
                    cat_atd_notices: {
                        table: 'sys_ux_list_category'
                        id: '09aa959bc6c144a38106824817d9387c'
                    }
                    cat_configuration: {
                        table: 'sys_ux_list_category'
                        id: '20ef09a8c4e148738b4e28785abc69e1'
                    }
                    cs_type_change: {
                        table: 'sys_script_client'
                        id: '2ee9b73e02ce48e4ba6d46eff0daf76d'
                    }
                    d_e10: {
                        table: 'sys_ui_element'
                        id: 'f9ca1028c98c4e9dacc18ceeeb09a1dc'
                    }
                    d_form: {
                        table: 'sys_ui_form'
                        id: 'c22b0e719b0740b5a65d97d1407a20a7'
                    }
                    d_fs1: {
                        table: 'sys_ui_form_section'
                        id: 'cbb2052db0f94642ba63e01f9494ae51'
                    }
                    d_sec1: {
                        table: 'sys_ui_section'
                        id: 'bbb3d34a8ef1452e959ece9aa355ac8e'
                    }
                    dgfip_01: {
                        table: 'x_snc_atd_or_dgfip_structure'
                        id: 'b3738740ad1a437f91c9cfc78403bc84'
                    }
                    dgfip_02: {
                        table: 'x_snc_atd_or_dgfip_structure'
                        id: '62f8b3b8371e46a1a413f1665094d36e'
                    }
                    dgfip_03: {
                        table: 'x_snc_atd_or_dgfip_structure'
                        id: '37561a1107344fc9bd580988ff329611'
                    }
                    dgfip_04: {
                        table: 'x_snc_atd_or_dgfip_structure'
                        id: 'f4f0d20623044f6ea557758f7b22f167'
                    }
                    dgfip_05: {
                        table: 'x_snc_atd_or_dgfip_structure'
                        id: '35b207f165b74afa9f0c845ec0774d50'
                    }
                    dgfip_06: {
                        table: 'x_snc_atd_or_dgfip_structure'
                        id: '395c01d51dea4ec78fd9fcb70d1ba662'
                    }
                    dgfip_07: {
                        table: 'x_snc_atd_or_dgfip_structure'
                        id: '6ffd584eee7244dab70587975daefbc2'
                    }
                    dgfip_08: {
                        table: 'x_snc_atd_or_dgfip_structure'
                        id: 'f479a702464b41889bc88a748a2b4a51'
                    }
                    list_all_atd: {
                        table: 'sys_ux_list'
                        id: '105516d2adf34760b9c8a354d673297e'
                    }
                    list_dgfip: {
                        table: 'sys_ux_list'
                        id: '738ebcf71bca4e7c90c1efd2c54b052e'
                    }
                    list_groups: {
                        table: 'sys_ux_list'
                        id: '204127b9c35d48a984c9fc16704770f6'
                    }
                    list_my_active_atd: {
                        table: 'sys_ux_list'
                        id: '6b49f0f0228448f2b8914cc00cc589b4'
                    }
                    list_my_pending_atd: {
                        table: 'sys_ux_list'
                        id: '6feec8b311e94029a72e910888b85c1e'
                    }
                    list_types: {
                        table: 'sys_ux_list'
                        id: '5ed851a2a98f48c8bb6aa7032d7a4993'
                    }
                    n_form: {
                        table: 'sys_ui_form'
                        id: '8ded11d1c6cd4b56ae696feedccfaf88'
                    }
                    n_fs1: {
                        table: 'sys_ui_form_section'
                        id: '2282e5690170466280cc2b4579932a9d'
                    }
                    n_fs2: {
                        table: 'sys_ui_form_section'
                        id: 'f78c844b950343f291ae1b1b5caee315'
                    }
                    n_fs3: {
                        table: 'sys_ui_form_section'
                        id: 'fe9763603ec147698621dc8b9114bcaa'
                    }
                    n_fs4: {
                        table: 'sys_ui_form_section'
                        id: '0e6c0adb5ca9493193431ea0af45905c'
                    }
                    n_fs5: {
                        table: 'sys_ui_form_section'
                        id: '47b2e9c3caf7427782ae3d30e75b0f7e'
                    }
                    n_fs6: {
                        table: 'sys_ui_form_section'
                        id: '7bb3e76a08f54e99ad834cd9cc5de61c'
                    }
                    n_sec1: {
                        table: 'sys_ui_section'
                        id: '50898aebf26a4f93b020aa8370062f6b'
                    }
                    n_sec2: {
                        table: 'sys_ui_section'
                        id: '78f63d83b3ac43cf924a4f6f96a61c64'
                    }
                    n_sec3: {
                        table: 'sys_ui_section'
                        id: '8f4abc10991144d489b75ce712534606'
                    }
                    n_sec4: {
                        table: 'sys_ui_section'
                        id: '813102d5d9164511806a43e2bca584ac'
                    }
                    n_sec5: {
                        table: 'sys_ui_section'
                        id: '58c6dfb1325a42128e5b3c15c4edf980'
                    }
                    n_sec6: {
                        table: 'sys_ui_section'
                        id: '7fc4d8f102d94ea295fcb45c727879d6'
                    }
                    notice_01: {
                        table: 'x_snc_atd_or_notice'
                        id: '732d718e2b5943969f35c6f3387b50de'
                    }
                    notice_02: {
                        table: 'x_snc_atd_or_notice'
                        id: 'be8a696a1e6d44ffa4fc6dd86aff3c5c'
                    }
                    notice_03: {
                        table: 'x_snc_atd_or_notice'
                        id: '0a9a064ed18040fdb16ebd440d21e907'
                    }
                    notice_04: {
                        table: 'x_snc_atd_or_notice'
                        id: 'd01c4226091b4b9b9741d370ad4a0bed'
                    }
                    notice_05: {
                        table: 'x_snc_atd_or_notice'
                        id: 'f02cd85c727d47eca79148347e81f4b4'
                    }
                    notice_06: {
                        table: 'x_snc_atd_or_notice'
                        id: 'd0e634fc0fd6423ea64007159a29ac14'
                    }
                    notice_07: {
                        table: 'x_snc_atd_or_notice'
                        id: '53ebf3d4378846cba213393bb38e1aa5'
                    }
                    notice_08: {
                        table: 'x_snc_atd_or_notice'
                        id: 'b3a6a6d253014175bbf21e52bb942df6'
                    }
                    notice_09: {
                        table: 'x_snc_atd_or_notice'
                        id: '82a89d947b114f3ea3a48ef5486d13df'
                    }
                    notice_10: {
                        table: 'x_snc_atd_or_notice'
                        id: 'd4f42b1edecb4a95ac9dcd69e11c4dc2'
                    }
                    notice_11: {
                        table: 'x_snc_atd_or_notice'
                        id: '25896e33bef64abca25badb5228ef7ec'
                    }
                    notice_12: {
                        table: 'x_snc_atd_or_notice'
                        id: '34591e69366e4a9985d13a8883e94667'
                    }
                    notice_13: {
                        table: 'x_snc_atd_or_notice'
                        id: '4c1fdb59a2ac43288ed442201d51f546'
                    }
                    notice_14: {
                        table: 'x_snc_atd_or_notice'
                        id: '07154ab5fff04cbd91bcdb0f8bdd6200'
                    }
                    notice_15: {
                        table: 'x_snc_atd_or_notice'
                        id: '113a73db63174ecdb423e58cf557ed13'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'f91634f5760e4a60864ed48b6e787920'
                    }
                    s1e00: {
                        table: 'sys_ui_element'
                        id: '0fbb1dcdf1bb4cabbb91d011e707e934'
                    }
                    s1e10: {
                        table: 'sys_ui_element'
                        id: 'f95b0a20f4c44317a2899b235779343a'
                    }
                    s1e100: {
                        table: 'sys_ui_element'
                        id: '228ca3b557b94ca78c56b3d0e8cad7ba'
                    }
                    s1e20: {
                        table: 'sys_ui_element'
                        id: '966a0cae70cc4d34a4b78ca8b2e9ef6b'
                    }
                    s1e30: {
                        table: 'sys_ui_element'
                        id: '2cba2de989084beea0eb9fb8bd7839d2'
                    }
                    s1e40: {
                        table: 'sys_ui_element'
                        id: '7fca5de985084f3f817d51551b94256b'
                    }
                    s1e50: {
                        table: 'sys_ui_element'
                        id: '3dc82ff4435d4777b77dda748f5dcb42'
                    }
                    s1e60: {
                        table: 'sys_ui_element'
                        id: 'd26c56bf70eb4744949d3d0200ce144a'
                    }
                    s1e70: {
                        table: 'sys_ui_element'
                        id: 'c3c2afbbe1b94f0f9b73ac3ae8f2d7f2'
                    }
                    s1e80: {
                        table: 'sys_ui_element'
                        id: '08b9b440a42f452fa54c77f2f978d46d'
                    }
                    s1e90: {
                        table: 'sys_ui_element'
                        id: 'b334d8794246489092731901c39b1dd6'
                    }
                    s2e00: {
                        table: 'sys_ui_element'
                        id: 'db1fc6719c8e4dff9e1158633684e7ae'
                    }
                    s2e10: {
                        table: 'sys_ui_element'
                        id: 'ee05147a8c4749bfbffddc7218f320b2'
                    }
                    s2e100: {
                        table: 'sys_ui_element'
                        id: 'fe640a18150548aebe8957e3aeed44af'
                    }
                    s2e110: {
                        table: 'sys_ui_element'
                        id: '0931812e3128410598894b44519a7044'
                    }
                    s2e20: {
                        table: 'sys_ui_element'
                        id: '160d3b469b2e44a1bf443ef18a7f9207'
                    }
                    s2e30: {
                        table: 'sys_ui_element'
                        id: 'dcdf36dddce447d68af02bc22ead7a84'
                    }
                    s2e40: {
                        table: 'sys_ui_element'
                        id: 'b88e233bb800436da141cb958a67d7d7'
                    }
                    s2e50: {
                        table: 'sys_ui_element'
                        id: 'cc0767f3ba134cda8bda6b0bc664d14a'
                    }
                    s2e60: {
                        table: 'sys_ui_element'
                        id: '94c6f70a407b485bb63a38e85acab58d'
                    }
                    s2e70: {
                        table: 'sys_ui_element'
                        id: '865ab63abca9417492779ef03fa5655e'
                    }
                    s2e80: {
                        table: 'sys_ui_element'
                        id: 'f2eac7d485c74ff49163742dcf969736'
                    }
                    s2e90: {
                        table: 'sys_ui_element'
                        id: 'a2c69c19f2c24a22bee76acc8ce351a1'
                    }
                    s3e00: {
                        table: 'sys_ui_element'
                        id: '07a2ad1ac63c4f0799eaab6e921a155f'
                    }
                    s3e10: {
                        table: 'sys_ui_element'
                        id: '6f31709672884daebbf9546542b71c0e'
                    }
                    s3e20: {
                        table: 'sys_ui_element'
                        id: '95ba985fae4c4df1a61f1f12d623b7e3'
                    }
                    s3e30: {
                        table: 'sys_ui_element'
                        id: '23656c7eb595433c8df75c27ae7e0c1d'
                    }
                    s3e40: {
                        table: 'sys_ui_element'
                        id: '8d2787b567e44e0c9f7310ba5b4891da'
                    }
                    s3e50: {
                        table: 'sys_ui_element'
                        id: '1238dd55d45549d490ada4568e2eddce'
                    }
                    s3e60: {
                        table: 'sys_ui_element'
                        id: 'fe407044fd414ac1b7f8daaa7aafca7a'
                    }
                    s4e00: {
                        table: 'sys_ui_element'
                        id: 'f04e42999d2d4e19a450cd78315dc569'
                    }
                    s4e10: {
                        table: 'sys_ui_element'
                        id: 'e2afcf9548c54df6aeb592efe91b387f'
                    }
                    s4e20: {
                        table: 'sys_ui_element'
                        id: 'd8c241e641ca4deebd3d727b8f877e6f'
                    }
                    s4e30: {
                        table: 'sys_ui_element'
                        id: '9bbbc0e375094d06b9db43b1dbb3bf49'
                    }
                    s4e40: {
                        table: 'sys_ui_element'
                        id: 'dc5e857da826452da7b8b46b6bcc35a4'
                    }
                    s4e50: {
                        table: 'sys_ui_element'
                        id: 'e2f4d9d734404f27be535d3ea47c896a'
                    }
                    s4e60: {
                        table: 'sys_ui_element'
                        id: '68e001c094e8445a824de4a1d15cdf8d'
                    }
                    s5e00: {
                        table: 'sys_ui_element'
                        id: '6f8000561b0b42da896ee06bb030abad'
                    }
                    s5e10: {
                        table: 'sys_ui_element'
                        id: 'e266a9fa8d2044e092110730b2e24834'
                    }
                    s5e20: {
                        table: 'sys_ui_element'
                        id: '07d1a235a37241b68555e6709fc9ee36'
                    }
                    s5e30: {
                        table: 'sys_ui_element'
                        id: 'a7ee4c5fe3ae46a8b4e44c96d1e77970'
                    }
                    s5e40: {
                        table: 'sys_ui_element'
                        id: '444cb7c8b2194857b3d4ab4942a76f07'
                    }
                    s5e50: {
                        table: 'sys_ui_element'
                        id: 'a46737328e4d4d89a0b1536da6b0a8dc'
                    }
                    s6e00: {
                        table: 'sys_ui_element'
                        id: '17fd97b1c53945c192941ae1e9482127'
                    }
                    s6e10: {
                        table: 'sys_ui_element'
                        id: '017bd213cb2d407491c8990073e8bed6'
                    }
                    s6e99: {
                        table: 'sys_ui_element'
                        id: '5ef9ea3c03d54f6c85e41f0dd9e63a06'
                    }
                    src_server_atdAclScript_ts: {
                        table: 'sys_module'
                        id: 'c3b6dc5952fd448b924cd9201f8885c3'
                    }
                    src_server_atdBusinessRules_ts: {
                        table: 'sys_module'
                        id: 'a9e41eef415c449ba8315cb3b1eb33ef'
                    }
                    t_e00: {
                        table: 'sys_ui_element'
                        id: '79ba6b821c074d97b115a14990d60151'
                    }
                    t_e10: {
                        table: 'sys_ui_element'
                        id: 'd897f60fd2314e309ec539ace1f58d17'
                    }
                    t_e20: {
                        table: 'sys_ui_element'
                        id: '5b2d6c2f26d642a8a4ba20cd938b68e8'
                    }
                    t_e30: {
                        table: 'sys_ui_element'
                        id: 'f7c03512842a4bdb8be212f276e50ffb'
                    }
                    t_e40: {
                        table: 'sys_ui_element'
                        id: '9a133d0be8804685b55eba6de40e3f41'
                    }
                    t_e50: {
                        table: 'sys_ui_element'
                        id: '47a99dcdc60549cf9d175ae500e4b04d'
                    }
                    t_form: {
                        table: 'sys_ui_form'
                        id: 'e30f7cf455fb45d683758f9d8f26789d'
                    }
                    t_fs1: {
                        table: 'sys_ui_form_section'
                        id: 'f49749b4b2954a5fb9a9a22459e15835'
                    }
                    t_sec1: {
                        table: 'sys_ui_section'
                        id: '5b8b625778bd4f49a24a32efe568106c'
                    }
                    ua_close_complete: {
                        table: 'sys_ui_action'
                        id: 'a1fd791ce76c40f1a70cf36fe934461b'
                    }
                    ua_close_incomplete: {
                        table: 'sys_ui_action'
                        id: '98922d71a9f74d5488fa85a1c986101d'
                    }
                    ua_close_skipped: {
                        table: 'sys_ui_action'
                        id: 'c3c9f97b10ad4d38b86e51031a120ccb'
                    }
                    ua_put_on_hold: {
                        table: 'sys_ui_action'
                        id: '67b1a7af30b247009474a804c5b78d3b'
                    }
                    ua_resume_work: {
                        table: 'sys_ui_action'
                        id: 'a048b7001463455a8c0b9c24db4f20ed'
                    }
                    ua_start_work: {
                        table: 'sys_ui_action'
                        id: 'fa2b8a9ca93a476a912bc04853b266dc'
                    }
                    w_atd_by_nature: {
                        table: 'par_dashboard_widget'
                        id: '2b0b00cd2a924dd48868b84210a9e448'
                    }
                    w_atd_by_partner: {
                        table: 'par_dashboard_widget'
                        id: '1d5ecea8bc024a30be6ccb6c602dc1b2'
                    }
                    w_atd_by_state: {
                        table: 'par_dashboard_widget'
                        id: 'ca7c0413dfaf4ef4bdf6ab28e7275078'
                    }
                    w_total_active: {
                        table: 'par_dashboard_widget'
                        id: 'eb37e3731efd49b484d4da5a236f0b51'
                    }
                    w_total_amount: {
                        table: 'par_dashboard_widget'
                        id: 'ec83003840ab4c278a8adaf1c095d014'
                    }
                    w_total_pending: {
                        table: 'par_dashboard_widget'
                        id: '11c5aa2b3c4f4e0d97758cbb85d7dc28'
                    }
                }
                composite: [
                    {
                        table: 'sys_user_role_contains'
                        id: '02ca627793204547afc68648034e0118'
                        key: {
                            role: {
                                id: '4c7147f72b2042e78d72c626984d5c70'
                                key: {
                                    name: 'x_snc_atd_or.agent'
                                }
                            }
                            contains: {
                                id: 'e1a8724a56914b9282f78f034b998201'
                                key: {
                                    name: 'canvas_user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0316042f269b418d83e6cefd31817571'
                        key: {
                            sys_security_acl: '004d4527f3bb4ef9bf31a3b002136916'
                            sys_user_role: {
                                id: '9ac6223428124177be8b7703055e444f'
                                key: {
                                    name: 'x_snc_atd_or.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '038c33532bac4cfc8aa2cde28e75a5e9'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'type'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '038ed1befb50467fae5228f04d23f9b6'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'xrt_reference'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0843e4435fea4cb9992c9f89967a2347'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'pending_reason'
                            value: 'attente_affectation_gestionnaire'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '08ab1ab202384b328b743a48ab654992'
                        key: {
                            list_id: {
                                id: 'e8f142f369ff4f6f8c503d32b776eb61'
                                key: {
                                    name: 'x_snc_atd_or_type'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '093ca4478cc2481a8f1572e547629e20'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'pending_reason'
                            value: 'autres'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0a30692fd7f34025a9c1bfcc6713b256'
                        key: {
                            name: 'x_snc_atd_or_type'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0ae43f5a598543cab8a8e51c4aa9132a'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'state'
                            value: '12'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0d262bc5324844c0811ca81719fdb6f0'
                        key: {
                            sys_security_acl: '511494a31dd24134887eaacad90effdf'
                            sys_user_role: {
                                id: '4c7147f72b2042e78d72c626984d5c70'
                                key: {
                                    name: 'x_snc_atd_or.agent'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '0e524a76cba8442198b5c350c4d90309'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'partner_company'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0e8612cf33f441f1a4cd030aa4e6cec9'
                        key: {
                            sys_security_acl: '4935122b732c4df1a8f9f62ca2b9ff7e'
                            sys_user_role: {
                                id: '9ac6223428124177be8b7703055e444f'
                                key: {
                                    name: 'x_snc_atd_or.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '11856f629365423a9881b78fda247964'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'amount'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1230a1623c9644f2ab06550a7d1322dc'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'partner_company'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '12f5c4331f65479aaee5a8e4a037d922'
                        key: {
                            list_id: {
                                id: '88c3821b097c4ed38b4ff2111a99a779'
                                key: {
                                    name: 'x_snc_atd_or_notice'
                                    view: {
                                        id: 'c63f567addb14c0ca3043dbc2eb3f97f'
                                        key: {
                                            name: 'x_snc_atd_or_my_atd'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '141d8018959e42a69fdd338601c4f3d2'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'pending_reason'
                            value: 'attente_traitement_service_interne'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '149081ed082a4610be3737da1b414b8f'
                        key: {
                            table: 'x_snc_atd_or_notice'
                            short_description: 'ATD - Bank account mandatory when bank is filled'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '16874a7f08024ef48c2d9af563d6ff19'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'state'
                            value: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1690336c33e046ada4367181de44f93a'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'pending_reason'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '17f1555ebbe04ae0bacf0b12aefb3b69'
                        key: {
                            list_id: {
                                id: '6997c2acba244948bf3538d3c1366615'
                                key: {
                                    name: 'x_snc_atd_or_notice'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'amount'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '18590d4005ed4f2bb8704068dfb25147'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'state'
                            value: '10'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '18a151cf1b914de983957bc06545dc86'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1a389e875653402d971a6ef839cb8fdb'
                        key: {
                            sys_security_acl: 'c212e44a25114b638816175b2bc762ab'
                            sys_user_role: {
                                id: '9ac6223428124177be8b7703055e444f'
                                key: {
                                    name: 'x_snc_atd_or.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '1def11faafe1492abc3b33c326dde8a9'
                        key: {
                            ui_policy: {
                                id: 'fa7b069d37ed4f11925837f559a84aad'
                                key: {
                                    table: 'x_snc_atd_or_notice'
                                    short_description: 'ATD - Make fields read-only when ATD is closed'
                                }
                            }
                            field: 'amount'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '1f193febbc6940a3b6aae6bf552628a3'
                        key: {
                            category: 'x_snc_atd_or_notice'
                            prefix: 'ATD'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1f4c7d67c70e4b6fabb6af939fccdca7'
                        key: {
                            name: 'x_snc_atd_or_type'
                            element: 'type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2067f2ea11704aafa69e736de4f1c235'
                        key: {
                            sys_security_acl: 'c989452530994455b2bbfdffe33dee84'
                            sys_user_role: {
                                id: '9ac6223428124177be8b7703055e444f'
                                key: {
                                    name: 'x_snc_atd_or.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '2101a4ba498045058061c78235c12b31'
                        key: {
                            name: 'x_snc_atd_or_dgfip_structure'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '213ce0b3cacc4fa783bb60c5f8d7c37e'
                        key: {
                            list_id: {
                                id: '6997c2acba244948bf3538d3c1366615'
                                key: {
                                    name: 'x_snc_atd_or_notice'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'type'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '225fc561d34d474684d02fc70b717ab8'
                        key: {
                            table: 'x_snc_atd_or_notice'
                            short_description: 'ATD - Pending reason mandatory when state is Pending'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '233feb2dac9d4f98a2362deca3a5545a'
                        key: {
                            ui_policy: {
                                id: 'fa7b069d37ed4f11925837f559a84aad'
                                key: {
                                    table: 'x_snc_atd_or_notice'
                                    short_description: 'ATD - Make fields read-only when ATD is closed'
                                }
                            }
                            field: 'bank_account'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '24dc1b2d4ce340738e3fe8fc01fed404'
                        key: {
                            name: 'x_snc_atd_or_dgfip_structure'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2563c089d79342cc9cf32df4692d89a0'
                        key: {
                            sys_security_acl: 'e7f284854f324a4ebba1ad491623e2cb'
                            sys_user_role: {
                                id: '9ac6223428124177be8b7703055e444f'
                                key: {
                                    name: 'x_snc_atd_or.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2701a2ccfdc64c8a88d049be2dbe9449'
                        key: {
                            name: 'x_snc_atd_or_dgfip_structure'
                            element: 'label'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '27c7a7eddb1e4ac7a1c0996e9e22ed4e'
                        key: {
                            ui_policy: {
                                id: 'fa7b069d37ed4f11925837f559a84aad'
                                key: {
                                    table: 'x_snc_atd_or_notice'
                                    short_description: 'ATD - Make fields read-only when ATD is closed'
                                }
                            }
                            field: 'short_description'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '28c4df72b1e84d8bbcfb21327c0b9ee9'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '29c351e12cde4d84a6f64885a7cfae5e'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'bank'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2b71cd44e4fe4484a02e1407b86d7ba8'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'impacted_department'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2b8e147e3ea94755bb7139ef8bea0e1f'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'amount'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2bc1e5fa86bb452db74d27911945f9db'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'unjustified_amount'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '2c7d1168a1264f638dfc3ca1987f6f9b'
                        key: {
                            list_id: {
                                id: '88c3821b097c4ed38b4ff2111a99a779'
                                key: {
                                    name: 'x_snc_atd_or_notice'
                                    view: {
                                        id: 'c63f567addb14c0ca3043dbc2eb3f97f'
                                        key: {
                                            name: 'x_snc_atd_or_my_atd'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'assignment_group'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2f908c6d79774c849cb38f279bbd0247'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'collectivity'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '315637bc4fe94893b78596a8768addd2'
                        key: {
                            name: 'x_snc_atd_or_dgfip_structure'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '31f52e912b7e4347b402efd4ae9d4380'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'nature'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '32f96ad19cd64c31a9f0992b280e95d5'
                        key: {
                            ui_policy: {
                                id: '49f49a7751e54985b322e13cab67058e'
                                key: {
                                    table: 'x_snc_atd_or_notice'
                                    short_description: 'ATD - XRT import fields always read-only'
                                }
                            }
                            field: 'xrt_reference'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '34e3c69509894712b382293c35dae932'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'pending_reason'
                            value: 'attente_piece_comptable'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '369f93e5fd404918859aef4e12737a19'
                        key: {
                            list_id: {
                                id: '88c3821b097c4ed38b4ff2111a99a779'
                                key: {
                                    name: 'x_snc_atd_or_notice'
                                    view: {
                                        id: 'c63f567addb14c0ca3043dbc2eb3f97f'
                                        key: {
                                            name: 'x_snc_atd_or_my_atd'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'type'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '37abdf124c2c4035a92b3e076ec9c63b'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '39f2c8ca1c0e402babf028501bc9f3ff'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'bank'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '3b5e691430f4487c806747baf91f12e6'
                        key: {
                            role: {
                                id: '9ac6223428124177be8b7703055e444f'
                                key: {
                                    name: 'x_snc_atd_or.admin'
                                }
                            }
                            contains: {
                                id: '4c7147f72b2042e78d72c626984d5c70'
                                key: {
                                    name: 'x_snc_atd_or.agent'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '3c589e25d8e449fd96f0321477d9b048'
                        key: {
                            ui_policy: {
                                id: 'fa7b069d37ed4f11925837f559a84aad'
                                key: {
                                    table: 'x_snc_atd_or_notice'
                                    short_description: 'ATD - Make fields read-only when ATD is closed'
                                }
                            }
                            field: 'last_reminder_date'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '3cb123bdc7e14127999c1502eaf4bd86'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'nature'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3ccbe16e0226474d92783b26654c7eb2'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'pending_reason'
                            value: 'attente_main_levee'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4099fb11cf5e4b6b95a649a33027e89c'
                        key: {
                            name: 'x_snc_atd_or_type'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '40abc0885c8747a196da5e24c3991362'
                        key: {
                            ui_policy: {
                                id: 'fa7b069d37ed4f11925837f559a84aad'
                                key: {
                                    table: 'x_snc_atd_or_notice'
                                    short_description: 'ATD - Make fields read-only when ATD is closed'
                                }
                            }
                            field: 'treasury'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '48dea1525c9e432f8f5824791255df4d'
                        key: {
                            list_id: {
                                id: '88c3821b097c4ed38b4ff2111a99a779'
                                key: {
                                    name: 'x_snc_atd_or_notice'
                                    view: {
                                        id: 'c63f567addb14c0ca3043dbc2eb3f97f'
                                        key: {
                                            name: 'x_snc_atd_or_my_atd'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'partner_company'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: '49f49a7751e54985b322e13cab67058e'
                        key: {
                            table: 'x_snc_atd_or_notice'
                            short_description: 'ATD - XRT import fields always read-only'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4b4732249fde4d59a07efcae86582439'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'treasury'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '4c7147f72b2042e78d72c626984d5c70'
                        key: {
                            name: 'x_snc_atd_or.agent'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '4f486f22460244bf83a0882de4454800'
                        key: {
                            list_id: {
                                id: '88c3821b097c4ed38b4ff2111a99a779'
                                key: {
                                    name: 'x_snc_atd_or_notice'
                                    view: {
                                        id: 'c63f567addb14c0ca3043dbc2eb3f97f'
                                        key: {
                                            name: 'x_snc_atd_or_my_atd'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'amount'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4fa57509d5c242db9dbc17a498366a9e'
                        key: {
                            name: 'x_snc_atd_or_dgfip_structure'
                            element: 'label'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '51a3a940be4245a08b9c5dd76d6e595a'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'collectivity'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '54ece5cef16c4965bd0fc2ba0db7db03'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'bank_account'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '55ddfcf1dfec4c02b8daa01895ba34c3'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'nature'
                            value: 'amendes'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '55eb53dc6e5846ce82916c0763177a88'
                        key: {
                            ui_policy: {
                                id: 'fa7b069d37ed4f11925837f559a84aad'
                                key: {
                                    table: 'x_snc_atd_or_notice'
                                    short_description: 'ATD - Make fields read-only when ATD is closed'
                                }
                            }
                            field: 'bank'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '56135a6688c94d16a08fda580a6e6f9b'
                        key: {
                            name: 'x_snc_atd_or_type'
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '562f60ef8b9047168dc9ea418962a1ad'
                        key: {
                            sys_security_acl: '3d24f8402c5548b8b7a7d10912e418d4'
                            sys_user_role: {
                                id: '4c7147f72b2042e78d72c626984d5c70'
                                key: {
                                    name: 'x_snc_atd_or.agent'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5aed953e84a3456db91102d277770e7e'
                        key: {
                            sys_security_acl: 'de257c6aaeaa431f956fb46f88dd22e8'
                            sys_user_role: {
                                id: '9ac6223428124177be8b7703055e444f'
                                key: {
                                    name: 'x_snc_atd_or.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5b129cf7908247a9a61f1a91228f2062'
                        key: {
                            sys_security_acl: 'c989452530994455b2bbfdffe33dee84'
                            sys_user_role: {
                                id: '4c7147f72b2042e78d72c626984d5c70'
                                key: {
                                    name: 'x_snc_atd_or.agent'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5b9b37649e2147c2bd259f491e670d30'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'pending_reason'
                            value: 'attente_decaissement'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5bdbfc16994443c1a4fb4b4c5efb7b79'
                        key: {
                            name: 'x_snc_atd_or_type'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5bdece2f11ac406da89e5b846a047d4a'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'site'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '5c9e28b765584990b9a8301da8c4ef61'
                        key: {
                            list_id: {
                                id: '88c3821b097c4ed38b4ff2111a99a779'
                                key: {
                                    name: 'x_snc_atd_or_notice'
                                    view: {
                                        id: 'c63f567addb14c0ca3043dbc2eb3f97f'
                                        key: {
                                            name: 'x_snc_atd_or_my_atd'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'assigned_to'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '5fc9617ffdd14ac5ba71d143cdc2d812'
                        key: {
                            name: 'x_snc_atd_or_dgfip_structure'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '60fd997a11b5438595be40121398c539'
                        key: {
                            list_id: {
                                id: 'e8f142f369ff4f6f8c503d32b776eb61'
                                key: {
                                    name: 'x_snc_atd_or_type'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '648becc1e6654db5ad62de9ad002de89'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '651c56f1c1ee41d788e301d202876cbc'
                        key: {
                            sys_security_acl: '511494a31dd24134887eaacad90effdf'
                            sys_user_role: {
                                id: '9ac6223428124177be8b7703055e444f'
                                key: {
                                    name: 'x_snc_atd_or.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '68782769f31947ddb47dfa858606cf7f'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'bank_reporting_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '68d451ad59554c0fa3b8cb24091df697'
                        key: {
                            ui_policy: {
                                id: 'fa7b069d37ed4f11925837f559a84aad'
                                key: {
                                    table: 'x_snc_atd_or_notice'
                                    short_description: 'ATD - Make fields read-only when ATD is closed'
                                }
                            }
                            field: 'description'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '6946d55291a4472aaad1e019c0354d79'
                        key: {
                            list_id: {
                                id: 'e8f142f369ff4f6f8c503d32b776eb61'
                                key: {
                                    name: 'x_snc_atd_or_type'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'active'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '6997c2acba244948bf3538d3c1366615'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '69d596d0d58b4d5bac8862ea6b59f546'
                        key: {
                            sys_security_acl: '485a993e32cd4ec68f35584dd002c191'
                            sys_user_role: {
                                id: '4c7147f72b2042e78d72c626984d5c70'
                                key: {
                                    name: 'x_snc_atd_or.agent'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6b9c21146a454551bf420421ec54b27a'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'bank_reporting_date'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6c0ca9c157e743a6a0d3d23ac8823652'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'state'
                            value: '2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6d51b8653ee54f1c940ce8b9c68501e6'
                        key: {
                            name: 'x_snc_atd_or_type'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6e8e3edaaf214804a85aa292377661a9'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'bank_account'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '6f4ae9ca23014d1a97899f8c09464bb2'
                        key: {
                            list_id: {
                                id: '88c3821b097c4ed38b4ff2111a99a779'
                                key: {
                                    name: 'x_snc_atd_or_notice'
                                    view: {
                                        id: 'c63f567addb14c0ca3043dbc2eb3f97f'
                                        key: {
                                            name: 'x_snc_atd_or_my_atd'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'bank_reporting_date'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '702ef8a27f134f11a3b8c785b0159283'
                        key: {
                            list_id: {
                                id: '6997c2acba244948bf3538d3c1366615'
                                key: {
                                    name: 'x_snc_atd_or_notice'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'assignment_group'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '71b455e9d3a74e4786197fd5cca9b0e3'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'xrt_imported'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '71e62159e3d94a49813b11b582d25411'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'impacted_department'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '751c12aae51c405fb671fe1b25774bfb'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'direct_debit_date'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '75d39be2cb4c444eafe6aadcaa903042'
                        key: {
                            ui_policy: {
                                id: 'fa7b069d37ed4f11925837f559a84aad'
                                key: {
                                    table: 'x_snc_atd_or_notice'
                                    short_description: 'ATD - Make fields read-only when ATD is closed'
                                }
                            }
                            field: 'nature'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '785c4cde8dbb405b825502bc85831476'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'xrt_imported'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '79284669c9a8411fa84b0ebeaf0ab814'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'nature'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '7aa10fe71a22493581b8d85ffcb01051'
                        key: {
                            ui_policy: {
                                id: 'fa7b069d37ed4f11925837f559a84aad'
                                key: {
                                    table: 'x_snc_atd_or_notice'
                                    short_description: 'ATD - Make fields read-only when ATD is closed'
                                }
                            }
                            field: 'unjustified_amount'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7b866e5dbbda41deb33574ed7a79ecd8'
                        key: {
                            sys_security_acl: '004d4527f3bb4ef9bf31a3b002136916'
                            sys_user_role: {
                                id: '4c7147f72b2042e78d72c626984d5c70'
                                key: {
                                    name: 'x_snc_atd_or.agent'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7bb17900743b48aba7cc63d75335bc1e'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'state'
                            value: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7c2d3df2a83c4fbb803636a96ca65b4f'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'xrt_import_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7cd11a5eeff24c5ab3157603b126418d'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'nature'
                            value: 'fournisseurs'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '7f925583232b4ad1a6503e7e815575e0'
                        key: {
                            list_id: {
                                id: '5fc9617ffdd14ac5ba71d143cdc2d812'
                                key: {
                                    name: 'x_snc_atd_or_dgfip_structure'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'label'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '801d3b3c3af245db8bca8fbfd42353d8'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'xrt_import_date'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '813b6536b1784e7eaca300515fdc1201'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'partner_company'
                            value: 'orange_business'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '84543a801f9e4ec18e0b605f3aaa5886'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'pending_reason'
                            value: 'attente_retour_banque'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '852b1bfc9ddf416ea7a245c0136924ad'
                        key: {
                            ui_policy: {
                                id: '149081ed082a4610be3737da1b414b8f'
                                key: {
                                    table: 'x_snc_atd_or_notice'
                                    short_description: 'ATD - Bank account mandatory when bank is filled'
                                }
                            }
                            field: 'bank_account'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '8567554dc587469aa4baeaa31e1a1647'
                        key: {
                            list_id: {
                                id: '6997c2acba244948bf3538d3c1366615'
                                key: {
                                    name: 'x_snc_atd_or_notice'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'bank_reporting_date'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: '858fc301369e447ba6cb417f16382129'
                        key: {
                            dashboard: '15d0b67bafb74df286b3800bcc5ff46a'
                            dashboard_tab: 'bbf567cac6384e84bf31fa3aa3d062ab'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '85f17ec9c664435e961b14bd52d40627'
                        key: {
                            name: 'x_snc_atd_or_notice'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8662766df0434cfe914ed40286dcd0e3'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'nature'
                            value: 'autres'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '88c3821b097c4ed38b4ff2111a99a779'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            view: {
                                id: 'c63f567addb14c0ca3043dbc2eb3f97f'
                                key: {
                                    name: 'x_snc_atd_or_my_atd'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8e39b0cc95574e2a9106501cf370dcf5'
                        key: {
                            name: 'x_snc_atd_or_type'
                            element: 'active'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8fabc852f2554c8ca828bbd5fae340e4'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'direct_debit_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '90b53ac4b1974ec9ba26acc46e46d7dd'
                        key: {
                            list_id: {
                                id: '6997c2acba244948bf3538d3c1366615'
                                key: {
                                    name: 'x_snc_atd_or_notice'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'treasury'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '917e11a326a04cb89dc8e4b7f00e4ba3'
                        key: {
                            ui_policy: {
                                id: 'fa7b069d37ed4f11925837f559a84aad'
                                key: {
                                    table: 'x_snc_atd_or_notice'
                                    short_description: 'ATD - Make fields read-only when ATD is closed'
                                }
                            }
                            field: 'partner_company'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '91e5973e14134127a2f9bd884fe2d51b'
                        key: {
                            list_id: {
                                id: '6997c2acba244948bf3538d3c1366615'
                                key: {
                                    name: 'x_snc_atd_or_notice'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '94f6341639be4ee99400417460028767'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'last_reminder_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '95b068ada17544759161f76e2260d5da'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'document_reference'
                        }
                    },
                    {
                        table: 'par_dashboard_visibility'
                        id: '95f7f30654f940e6a1b3ca46880ef780'
                        key: {
                            dashboard: '15d0b67bafb74df286b3800bcc5ff46a'
                            experience: '12e81d53cac240b8a4425e491a4a9020'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '975f395cfabb432fa1bd7fa830ab7e5f'
                        key: {
                            list_id: {
                                id: '6997c2acba244948bf3538d3c1366615'
                                key: {
                                    name: 'x_snc_atd_or_notice'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'nature'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: '97a3bb251606453fba661acdc5125628'
                        key: {
                            ui_policy: {
                                id: 'fa7b069d37ed4f11925837f559a84aad'
                                key: {
                                    table: 'x_snc_atd_or_notice'
                                    short_description: 'ATD - Make fields read-only when ATD is closed'
                                }
                            }
                            field: 'assigned_to'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9a5b0df85989494283b4bd090ce6c0ec'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '9ac6223428124177be8b7703055e444f'
                        key: {
                            name: 'x_snc_atd_or.admin'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9da07f8f006f48c2936171f3ca3d2743'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'partner_company'
                            value: 'orange_sa'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '9e991c43de464d21aee7e2c09eb4de23'
                        key: {
                            list_id: {
                                id: '6997c2acba244948bf3538d3c1366615'
                                key: {
                                    name: 'x_snc_atd_or_notice'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'partner_company'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'a148d6a06c54480d8e9be7d91932a215'
                        key: {
                            ui_policy: {
                                id: 'fa7b069d37ed4f11925837f559a84aad'
                                key: {
                                    table: 'x_snc_atd_or_notice'
                                    short_description: 'ATD - Make fields read-only when ATD is closed'
                                }
                            }
                            field: 'document_reference'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a150cf6f8ac3406092211478cec4b78c'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'xrt_reference'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a1b5fdcd9e794287a31de20fec1139b2'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'pending_reason'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'a21df0cc591c4591bbefbeaf7acad2c4'
                        key: {
                            logical_table_name: 'x_snc_atd_or_type'
                            col_name_string: 'type'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'a2d003db53f74cd9bae16a65c97b9cd3'
                        key: {
                            ui_policy: {
                                id: '225fc561d34d474684d02fc70b717ab8'
                                key: {
                                    table: 'x_snc_atd_or_notice'
                                    short_description: 'ATD - Pending reason mandatory when state is Pending'
                                }
                            }
                            field: 'pending_reason'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'a69b5d04b3dc46368fd83f34ab01a274'
                        key: {
                            name: 'x_snc_atd_or_dgfip_structure'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a87d40c6a00c43889977dde31cc54bb6'
                        key: {
                            sys_security_acl: '485a993e32cd4ec68f35584dd002c191'
                            sys_user_role: {
                                id: '9ac6223428124177be8b7703055e444f'
                                key: {
                                    name: 'x_snc_atd_or.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'ac62fe0e502f43168dce18f8cfdea137'
                        key: {
                            name: 'x_snc_atd_or_notice'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'adc36c78ab124fb6b9c9837085613aa4'
                        key: {
                            sys_security_acl: '15bdfa64a4e5416fb3b4c7c05183190a'
                            sys_user_role: {
                                id: '9ac6223428124177be8b7703055e444f'
                                key: {
                                    name: 'x_snc_atd_or.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ae2514714b5e492588abd982baf975c4'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'treasury'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'b26bc30f950048ccb91897476ee205e8'
                        key: {
                            ui_policy: {
                                id: 'fa7b069d37ed4f11925837f559a84aad'
                                key: {
                                    table: 'x_snc_atd_or_notice'
                                    short_description: 'ATD - Make fields read-only when ATD is closed'
                                }
                            }
                            field: 'bank_reporting_date'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'b366a568921041a1a5710b1a4b318dc1'
                        key: {
                            ui_policy: {
                                id: 'fa7b069d37ed4f11925837f559a84aad'
                                key: {
                                    table: 'x_snc_atd_or_notice'
                                    short_description: 'ATD - Make fields read-only when ATD is closed'
                                }
                            }
                            field: 'amount_pending_allocation'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b6267511ac5246c7910cceeae1a57efd'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'nature'
                            value: 'erreur_tiers'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b7bed96c463f4c7fbcd40c01256cbb0b'
                        key: {
                            name: 'x_snc_atd_or_type'
                            element: 'type'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'b7f8052f5d5148e58be1e5a1e4899483'
                        key: {
                            ui_policy: {
                                id: 'fa7b069d37ed4f11925837f559a84aad'
                                key: {
                                    table: 'x_snc_atd_or_notice'
                                    short_description: 'ATD - Make fields read-only when ATD is closed'
                                }
                            }
                            field: 'refunded_amount'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b84cc2a4b86c4b70b2dfdaa4db5bff4b'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'refunded_amount'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'b92890ba24a4486bbc8b9d4aa414b544'
                        key: {
                            list_id: {
                                id: '6997c2acba244948bf3538d3c1366615'
                                key: {
                                    name: 'x_snc_atd_or_notice'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'b9be209e781444e08b7fe4edd92dc5b6'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'bf115cc5f6564003bd753870095ec0c9'
                        key: {
                            list_id: {
                                id: '88c3821b097c4ed38b4ff2111a99a779'
                                key: {
                                    name: 'x_snc_atd_or_notice'
                                    view: {
                                        id: 'c63f567addb14c0ca3043dbc2eb3f97f'
                                        key: {
                                            name: 'x_snc_atd_or_my_atd'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c1a7dc9c19df455fb0089df0b03180bf'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'partner_company'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'c44438e72b42408a9322765eb7422f34'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'pending_reason'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c4b5367909dc4d909a300777700f46f6'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'pending_reason'
                            value: 'attente_regul_totem_osa'
                        }
                    },
                    {
                        table: 'sys_ui_view'
                        id: 'c63f567addb14c0ca3043dbc2eb3f97f'
                        key: {
                            name: 'x_snc_atd_or_my_atd'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'c686b2b490d04c2ab11615250a88f06c'
                        key: {
                            ui_policy: {
                                id: '49f49a7751e54985b322e13cab67058e'
                                key: {
                                    table: 'x_snc_atd_or_notice'
                                    short_description: 'ATD - XRT import fields always read-only'
                                }
                            }
                            field: 'xrt_import_date'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'c68ccc9828ff42859f2f219d61146b6b'
                        key: {
                            ui_policy: {
                                id: 'fa7b069d37ed4f11925837f559a84aad'
                                key: {
                                    table: 'x_snc_atd_or_notice'
                                    short_description: 'ATD - Make fields read-only when ATD is closed'
                                }
                            }
                            field: 'impacted_department'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'cb5b884318234bbebd5276be9bc1bbd0'
                        key: {
                            ui_policy: {
                                id: 'fa7b069d37ed4f11925837f559a84aad'
                                key: {
                                    table: 'x_snc_atd_or_notice'
                                    short_description: 'ATD - Make fields read-only when ATD is closed'
                                }
                            }
                            field: 'collectivity'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'cc31581be4c3443eb516af18f79e2769'
                        key: {
                            list_id: {
                                id: '88c3821b097c4ed38b4ff2111a99a779'
                                key: {
                                    name: 'x_snc_atd_or_notice'
                                    view: {
                                        id: 'c63f567addb14c0ca3043dbc2eb3f97f'
                                        key: {
                                            name: 'x_snc_atd_or_my_atd'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'nature'
                        }
                    },
                    {
                        table: 'par_dashboard_canvas'
                        id: 'cd6a09aece824b3d89ad8d418fe11cc4'
                        key: {
                            dashboard: '15d0b67bafb74df286b3800bcc5ff46a'
                            dashboard_tab: 'fbb4deb707954ab485d8a246cd94cb2b'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd0b0556d30a4429bbb4504ad17e15c9f'
                        key: {
                            sys_security_acl: '638480391f784f7f9dfced9ef237d5c9'
                            sys_user_role: {
                                id: '9ac6223428124177be8b7703055e444f'
                                key: {
                                    name: 'x_snc_atd_or.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'd334433ea4f14c9082e1ed8c83e0c8d6'
                        key: {
                            name: 'x_snc_atd_or_type'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd5d6184fc19444cda6f4fc0f16134cdb'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'unjustified_amount'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'd9b4ad72c0c84372a376732b2be9cd39'
                        key: {
                            ui_policy: {
                                id: 'fa7b069d37ed4f11925837f559a84aad'
                                key: {
                                    table: 'x_snc_atd_or_notice'
                                    short_description: 'ATD - Make fields read-only when ATD is closed'
                                }
                            }
                            field: 'direct_debit_date'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: 'da0a942b9a094cfa8825e9f9f17bae13'
                        key: {
                            role: {
                                id: '9ac6223428124177be8b7703055e444f'
                                key: {
                                    name: 'x_snc_atd_or.admin'
                                }
                            }
                            contains: {
                                id: '621116cd84864fb292b847e5a1342bc7'
                                key: {
                                    name: 'canvas_admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'dac19193cd834b3497fcd101954cc6bf'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'site'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e0f9a0249e0246b9bd6dceb776bc7341'
                        key: {
                            sys_security_acl: 'fc60ee7e44b643109dead3c16bbbce9c'
                            sys_user_role: {
                                id: '9ac6223428124177be8b7703055e444f'
                                key: {
                                    name: 'x_snc_atd_or.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e41e10f552c740c29b57861e62819f5f'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'document_reference'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'e467d797fcc049588b50375ba8b48cf4'
                        key: {
                            ui_policy: {
                                id: 'fa7b069d37ed4f11925837f559a84aad'
                                key: {
                                    table: 'x_snc_atd_or_notice'
                                    short_description: 'ATD - Make fields read-only when ATD is closed'
                                }
                            }
                            field: 'type'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e5357269f9e345988c775d70667fcd48'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'partner_company'
                            value: 'totem_france'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e5fbc0dccaef4956b08486ce19eeac00'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'amount_pending_allocation'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'e8f142f369ff4f6f8c503d32b776eb61'
                        key: {
                            name: 'x_snc_atd_or_type'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'ede00ea4de4948cb8b0e267985272b66'
                        key: {
                            ui_policy: {
                                id: '49f49a7751e54985b322e13cab67058e'
                                key: {
                                    table: 'x_snc_atd_or_notice'
                                    short_description: 'ATD - XRT import fields always read-only'
                                }
                            }
                            field: 'xrt_imported'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'eeca12c85e0445aea5c28c307ef79545'
                        key: {
                            name: 'x_snc_atd_or_type'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'ef1ccfb663fc4c98b64a1bea2beb59d8'
                        key: {
                            ui_policy: {
                                id: 'fa7b069d37ed4f11925837f559a84aad'
                                key: {
                                    table: 'x_snc_atd_or_notice'
                                    short_description: 'ATD - Make fields read-only when ATD is closed'
                                }
                            }
                            field: 'site'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'f24a5cf150d447069047cb4f25a00951'
                        key: {
                            ui_policy: {
                                id: 'fa7b069d37ed4f11925837f559a84aad'
                                key: {
                                    table: 'x_snc_atd_or_notice'
                                    short_description: 'ATD - Make fields read-only when ATD is closed'
                                }
                            }
                            field: 'pending_reason'
                        }
                    },
                    {
                        table: 'sys_ui_policy_action'
                        id: 'f2cdcf8af47e46078f29f904b7140484'
                        key: {
                            ui_policy: {
                                id: 'fa7b069d37ed4f11925837f559a84aad'
                                key: {
                                    table: 'x_snc_atd_or_notice'
                                    short_description: 'ATD - Make fields read-only when ATD is closed'
                                }
                            }
                            field: 'assignment_group'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f3451eb6f78349b482b4722b137b8b7a'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'state'
                            value: '11'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f3c8fbf889f24e3eaf26cd481890fd5c'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'refunded_amount'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f520201abace4957b6aa645b799c8e2e'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'amount_pending_allocation'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f701d89a602746dba4bfd4a0acd19256'
                        key: {
                            sys_security_acl: 'c212e44a25114b638816175b2bc762ab'
                            sys_user_role: {
                                id: '4c7147f72b2042e78d72c626984d5c70'
                                key: {
                                    name: 'x_snc_atd_or.agent'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f9b7f8983dd44e02b290585506bab370'
                        key: {
                            sys_security_acl: '13e420a78a184f16a398896b7a981d62'
                            sys_user_role: {
                                id: '9ac6223428124177be8b7703055e444f'
                                key: {
                                    name: 'x_snc_atd_or.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'fa1c531f78d64e53b6b35dc2bbfaec5a'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'pending_reason'
                            value: 'attente_remboursement'
                        }
                    },
                    {
                        table: 'sys_ui_policy'
                        id: 'fa7b069d37ed4f11925837f559a84aad'
                        key: {
                            table: 'x_snc_atd_or_notice'
                            short_description: 'ATD - Make fields read-only when ATD is closed'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'fb88c3a32459443eaff3020f78b928ef'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'nature'
                            value: 'clients'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fc3785982029489d8e215f0d57289259'
                        key: {
                            name: 'x_snc_atd_or_notice'
                            element: 'last_reminder_date'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'fcda92a7a0264e339f3fce1222faca4d'
                        key: {
                            list_id: {
                                id: '6997c2acba244948bf3538d3c1366615'
                                key: {
                                    name: 'x_snc_atd_or_notice'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'assigned_to'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'fcf6ec9fa2d846e9bdfd888dbab03007'
                        key: {
                            sys_security_acl: 'e719ca38af7041e5a73840e321c3098d'
                            sys_user_role: {
                                id: '9ac6223428124177be8b7703055e444f'
                                key: {
                                    name: 'x_snc_atd_or.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'ff52509656734323adbbcc898ecb7b7e'
                        key: {
                            list_id: {
                                id: '88c3821b097c4ed38b4ff2111a99a779'
                                key: {
                                    name: 'x_snc_atd_or_notice'
                                    view: {
                                        id: 'c63f567addb14c0ca3043dbc2eb3f97f'
                                        key: {
                                            name: 'x_snc_atd_or_my_atd'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'treasury'
                        }
                    },
                ]
            }
        }
    }
}
